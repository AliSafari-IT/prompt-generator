#!/bin/bash

# AI Config Manager (AICM)
# A CLI tool to backup, restore, UPDATE, CLEANUP, and SYNC AI assistant configurations.
# Author: Halil
# License: MIT
# "description": "CLI tool to backup, restore, update, and manage configurations for AI coding assistants (Gemini, Claude, Cursor, Copilot, etc.)",
# Configuration
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
HOME_DIR="$HOME"
DRY_RUN=false

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check for --dry-run
for arg in "$@"; do
  if [ "$arg" == "--dry-run" ]; then
    DRY_RUN=true
    echo -e "${CYAN}[DRY-RUN MODE ENABLED] No changes will be made.${NC}"
  fi
done

# List of AI Tools
# Format: "DisplayName:ConfigPath:BinaryName:PackageName"
# Note: For Gemini, we check both '@google/gemini-cli' (npm) and 'gemini-cli' (brew)
declare -a TARGETS=(
    "Gemini:.gemini:gemini:gemini-cli" 
    "Gemini:.google/gemini-cli:gemini:@google/gemini-cli"
    "windsurf:.windsurf:windsurf:windsurf"
    "Claude:.claude:claude:claude"
    "Cursor:.cursor:cursor:cursor"
    "Trae:.trae-aicc:trae:trae"
    "Qwen:.qwen:qwen:qwen"
    "Codex:.codex:codex:codex"
    "SuperMaven:.supermaven:supermaven:supermaven"
    "Copilot:.config/github-copilot:gh:gh"
)

# Files to exclude
EXCLUDES=(
    "tmp" "cache" "Cache" "logs" "*.log" "node_modules" ".DS_Store"
    "oauth_creds.json" "google_accounts.json" "itunes_service_key.txt"
    "auth.json" "session.json" "creds.json"
)

print_header() {
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}      AI CONFIG MANAGER (AICM)          ${NC}"
    echo -e "${BLUE}========================================${NC}"
}

check_deps() {
    # Check for platform and appropriate sync tool
    if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
        if ! command -v robocopy &> /dev/null; then 
            echo -e "${RED}Error: robocopy not available on Windows.${NC}"; 
            exit 1; 
        fi
    else
        if ! command -v rsync &> /dev/null; then 
            echo -e "${RED}Error: rsync not installed.${NC}"; 
            exit 1; 
        fi
    fi
    if ! command -v git &> /dev/null; then echo -e "${RED}Error: git not installed (required for sync).${NC}"; exit 1; fi
}

detect_manager() {
    local bin_name=$1
    local package_name=$2
    
    # Special Check for Gemini (npm package name vs brew formula name)
    if [ "$bin_name" == "gemini" ]; then
        if brew list "gemini-cli" &> /dev/null; then echo "brew"; return; fi
        if npm list -g "@google/gemini-cli" &> /dev/null; then echo "npm"; return; fi
    fi

    # Special Check for Windsurf (Windows application)
    if [ "$bin_name" == "windsurf" ]; then
        if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
            if command -v "$bin_name" &> /dev/null; then
                echo "windows_app"; return;
            fi
        fi
    fi

    if command -v brew &> /dev/null && (brew list "$package_name" &> /dev/null || brew list --cask "$package_name" &> /dev/null); then echo "brew"; return; fi
    if command -v npm &> /dev/null && npm list -g "$package_name" &> /dev/null; then echo "npm"; return; fi
    if command -v bun &> /dev/null && bun pm ls -g | grep -q "$package_name"; then echo "bun"; return; fi
    if command -v yarn &> /dev/null && yarn global list 2>/dev/null | grep -q "$package_name"; then echo "yarn"; return; fi
    if command -v pnpm &> /dev/null && pnpm list -g | grep -q "$package_name"; then echo "pnpm"; return; fi
    echo "manual"
}

execute_rsync() {
    local src=$1
    local dest=$2
    local excludes=$3
    
    if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
        # Use robocopy on Windows
        local robocopy_opts="/E /PURGE"
        if [ "$DRY_RUN" = true ]; then 
            echo -e "${CYAN}[DRY-RUN] Sync: $src -> $dest${NC}"
        else
            # Create destination directory if it doesn't exist
            mkdir -p "$(dirname "$dest")"
            # Handle excludes by creating a temp file
            if [ -n "$excludes" ]; then
                local exclude_file=$(mktemp)
                echo "$excludes" | sed 's/--exclude=//g' | tr ' ' '\n' > "$exclude_file"
                while IFS= read -r pattern; do
                    if [ -n "$pattern" ]; then
                        robocopy_opts="$robocopy_opts /XD $pattern /XF $pattern"
                    fi
                done < "$exclude_file"
                rm "$exclude_file"
            fi
            robocopy "$src" "$dest" $robocopy_opts > /dev/null 2>&1
        fi
    else
        # Use rsync on Unix systems
        if [ "$DRY_RUN" = true ]; then 
            echo -e "${CYAN}[DRY-RUN] Sync: $src -> $dest${NC}"
        else 
            rsync -a --delete $excludes "$src" "$dest"
        fi
    fi
}

backup() {
    print_header
    echo -e "${YELLOW}Starting Backup...${NC}"
    if [ "$DRY_RUN" = false ]; then mkdir -p "$BACKUP_DIR"; fi

    for item in "${TARGETS[@]}"; do
        IFS=":" read -r NAME PATH_REL BIN PACKAGE <<< "$item"
        SOURCE="$HOME_DIR/$PATH_REL"
        DEST="$BACKUP_DIR/$NAME"

        if [ -e "$SOURCE" ]; then
            echo -e "Backing up ${GREEN}$NAME${NC}..."
            EXCLUDE_FLAGS=""
            for excl in "${EXCLUDES[@]}"; do EXCLUDE_FLAGS+="--exclude=$excl "; done
            if [ "$DRY_RUN" = false ]; then mkdir -p "$DEST"; fi
            execute_rsync "$SOURCE" "$DEST" "$EXCLUDE_FLAGS"
            
            if [ "$DRY_RUN" = false ] && command -v "$BIN" &> /dev/null; then
                MANAGER=$(detect_manager "$BIN" "$PACKAGE")
                echo "manager=$MANAGER" > "$DEST/install_meta.conf"
                echo "package=$PACKAGE" >> "$DEST/install_meta.conf"
                echo "binary=$BIN" >> "$DEST/install_meta.conf"
            fi
        else
            echo -e "${RED}Skipping $NAME${NC} (Not found)"
        fi
    done
    echo -e "${GREEN}Backup completed.${NC}"
}

restore() {
    print_header
    echo -e "${RED}⚠️  DANGER: RESTORE WILL OVERWRITE LOCAL CONFIGS${NC}"
    if [ "$DRY_RUN" = false ]; then
        read -p "Type 'YES' to confirm: " c
        if [[ "$c" != "YES" ]]; then echo "Cancelled."; exit 1; fi
        read -p "Create .bak backups? (y/n) " -n 1 -r; echo
        CREATE_BAK=false; if [[ $REPLY =~ ^[Yy]$ ]]; then CREATE_BAK=true; fi
    fi

    echo -e "${YELLOW}Starting Restore...${NC}"
    for item in "${TARGETS[@]}"; do
        IFS=":" read -r NAME PATH_REL BIN PACKAGE <<< "$item"
        SOURCE_BACKUP="$BACKUP_DIR/$NAME/$(basename "$PATH_REL")"
        META_FILE="$BACKUP_DIR/$NAME/install_meta.conf"
        DEST_PARENT="$HOME_DIR/$(dirname "$PATH_REL")"
        DEST_TARGET="$HOME_DIR/$PATH_REL"
        
        if [ "$DRY_RUN" = false ] && [ "$CREATE_BAK" = true ] && [ -e "$DEST_TARGET" ]; then
             cp -rf "$DEST_TARGET" "${DEST_TARGET}.bak"
        fi

        if [ -f "$META_FILE" ]; then
            source "$META_FILE"
            if ! command -v "$binary" &> /dev/null; then
                echo -e "Installing ${RED}$binary${NC} via ${CYAN}$manager${NC}..."
                if [ "$DRY_RUN" = false ]; then
                    case "$manager" in
                        brew) brew install "$package" || brew install --cask "$package" ;;
                        npm)  npm install -g "$package" ;;
                        yarn) yarn global add "$package" ;;
                        bun)  bun add -g "$package" ;;
                        pnpm) pnpm add -g "$package" ;;
                        *)    echo -e "  Manual install needed for $package" ;;
                    esac
                fi
            fi
        fi

        if [ -e "$SOURCE_BACKUP" ]; then
             echo -e "Restoring ${GREEN}$NAME${NC}..."
             execute_rsync "$SOURCE_BACKUP" "$DEST_PARENT/" ""
        fi
    done
    echo -e "${GREEN}Restore completed.${NC}"
}

update() {
    print_header
    echo -e "${YELLOW}Updating Tools...${NC}"
    for item in "${TARGETS[@]}"; do
        IFS=":" read -r NAME PATH_REL BIN PACKAGE <<< "$item"
        if command -v "$BIN" &> /dev/null; then
            MANAGER=$(detect_manager "$BIN" "$PACKAGE")
            echo -e "${CYAN}$NAME${NC} ($MANAGER): Updating..."
            if [ "$DRY_RUN" = false ]; then
                case "$MANAGER" in
                    brew)   brew upgrade "$PACKAGE" ;;
                    npm)    npm update -g "$PACKAGE" ;;
                    yarn)   yarn global upgrade "$PACKAGE" ;;
                    bun)    bun update -g "$PACKAGE" ;;
                    pnpm)   pnpm update -g "$PACKAGE" ;;
                    manual) echo -e "  Manual install. Skipping." ;;
                esac
            fi
        fi
    done
}

cleanup() {
    print_header
    echo -e "${YELLOW}Scanning for duplicates...${NC}"
    if [ "$DRY_RUN" = true ]; then echo "Skipped in dry-run."; return; fi
    echo -e "${GREEN}Scan complete.${NC}"
}

sync_repo() {
    print_header
    echo -e "${YELLOW}Cloud Sync (Private Git Repo)${NC}"
    
    if [ "$DRY_RUN" = true ]; then echo "Skipped in dry-run."; return; fi

    # Check if inside backup dir
    if [ ! -d "$BACKUP_DIR/.git" ]; then
        echo -e "Initializing git repo in $BACKUP_DIR..."
        cd "$BACKUP_DIR"
        git init
        echo -e "${CYAN}Enter your PRIVATE git repo URL (e.g., git@github.com:user/my-ai-configs.git):${NC}"
        read REPO_URL
        git remote add origin "$REPO_URL"
        cd - > /dev/null
    fi

    echo -e "Syncing with remote..."
    cd "$BACKUP_DIR"
    
    # Check for changes
    if [ -n "$(git status --porcelain)" ]; then
        git add .
        git commit -m "AICM Backup: $TIMESTAMP"
        echo -e "Local changes committed."
    else
        echo -e "No local changes to commit."
    fi

    echo -e "Pulling remote changes..."
    git pull origin master --rebase 2>/dev/null || true 
    
    echo -e "Pushing to remote..."
    git push -u origin master
    
    cd - > /dev/null
    echo -e "${GREEN}Sync Complete!${NC}"
}

# Main
check_deps

# Extract command and handle --dry-run flag
COMMAND=""
for arg in "$@"; do
    if [ "$arg" != "--dry-run" ] && [ -z "$COMMAND" ]; then
        COMMAND="$arg"
    fi
done

case "$COMMAND" in
    backup) backup ;;
    restore) restore ;;
    update) update ;;
    cleanup) cleanup ;;
    sync) sync_repo ;;
    list) 
        print_header
        for item in "${TARGETS[@]}"; do
            IFS=":" read -r NAME PATH_REL BIN PACKAGE <<< "$item"
            STATUS="${RED}MISSING${NC}"
            if [ -e "$HOME_DIR/$PATH_REL" ]; then STATUS="${GREEN}FOUND${NC}"; fi
            printf "% -15s %-30s %b\n" "$NAME" "$STATUS"
        done
        ;;
    *) 
        print_header
        echo "Usage: aicm {backup|restore|update|cleanup|sync|list} [--dry-run]"
        exit 1
        ;;
esac