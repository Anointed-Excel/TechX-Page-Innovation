#!/bin/bash

# TechX Database Backup Script
# Run this before any major deployments or updates

# Configuration
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="./backups"
BACKUP_NAME="techx_backup_${TIMESTAMP}"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}========================================${NC}"
echo -e "${YELLOW}  TechX Database Backup Script${NC}"
echo -e "${YELLOW}========================================${NC}\n"

# Create backup directory if it doesn't exist
if [ ! -d "$BACKUP_DIR" ]; then
    echo -e "${YELLOW}Creating backup directory...${NC}"
    mkdir -p "$BACKUP_DIR"
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo -e "${RED}Error: .env file not found!${NC}"
    echo -e "${RED}Please ensure .env file exists with MONGO_URI${NC}"
    exit 1
fi

# Load environment variables
export $(grep -v '^#' .env | xargs)

# Check if MONGO_URI is set
if [ -z "$MONGO_URI" ]; then
    echo -e "${RED}Error: MONGO_URI not found in .env file!${NC}"
    exit 1
fi

echo -e "${GREEN}Starting backup...${NC}"
echo -e "Backup name: ${BACKUP_NAME}"
echo -e "Destination: ${BACKUP_DIR}/${BACKUP_NAME}\n"

# Perform backup
mongodump --uri="$MONGO_URI" --out="${BACKUP_DIR}/${BACKUP_NAME}"

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}========================================${NC}"
    echo -e "${GREEN}✅ Backup completed successfully!${NC}"
    echo -e "${GREEN}========================================${NC}\n"
    echo -e "Backup location: ${BACKUP_DIR}/${BACKUP_NAME}"
    
    # Calculate backup size
    BACKUP_SIZE=$(du -sh "${BACKUP_DIR}/${BACKUP_NAME}" | cut -f1)
    echo -e "Backup size: ${BACKUP_SIZE}"
    
    # List recent backups
    echo -e "\n${YELLOW}Recent backups:${NC}"
    ls -lht "$BACKUP_DIR" | head -6
    
    echo -e "\n${GREEN}To restore this backup, run:${NC}"
    echo -e "mongorestore --uri=\"\$MONGO_URI\" --drop ${BACKUP_DIR}/${BACKUP_NAME}"
    
else
    echo -e "\n${RED}========================================${NC}"
    echo -e "${RED}❌ Backup failed!${NC}"
    echo -e "${RED}========================================${NC}\n"
    echo -e "${RED}Please check your MongoDB connection and try again.${NC}"
    exit 1
fi

# Cleanup old backups (keep last 10)
BACKUP_COUNT=$(ls -1 "$BACKUP_DIR" | wc -l)
if [ "$BACKUP_COUNT" -gt 10 ]; then
    echo -e "\n${YELLOW}Cleaning up old backups (keeping last 10)...${NC}"
    ls -t "$BACKUP_DIR" | tail -n +11 | xargs -I {} rm -rf "${BACKUP_DIR}/{}"
    echo -e "${GREEN}Cleanup completed.${NC}"
fi

echo ""
