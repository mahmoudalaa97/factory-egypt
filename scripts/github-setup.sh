#!/bin/bash

# GitHub Repository Setup Script for Factory Egypt
# This script helps you create a GitHub repository and push your code

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}===========================================${NC}"
echo -e "${BLUE}Factory Egypt - GitHub Setup${NC}"
echo -e "${BLUE}===========================================${NC}"
echo ""

# Step 1: Create GitHub Repository
echo -e "${YELLOW}Step 1: Create GitHub Repository${NC}"
echo ""
echo "1. Go to: https://github.com/new"
echo "2. Repository name: factory-egypt"
echo "3. Choose your visibility (Public/Private)"
echo "4. Don't initialize with README"
echo "5. Create the repository"
echo "6. Copy the repository URL"
echo ""
read -p "Press ${GREEN}Enter${NC} when you've created the repository..."

# Step 2: Connect Local Repository
echo -e "${YELLOW}Step 2: Connect Local Repository to GitHub${NC}"
echo ""

# Prompt for GitHub username
read -p "Enter your ${GREEN}GitHub username${NC}: " github_username
if [ -z "$github_username" ]; then
    echo -e "${RED}Error: Username is required${NC}"
    exit 1
fi

# Add GitHub remote
git remote add origin https://github.com/$github_username/factory-egypt.git

echo -e "${GREEN}✓${NC} Added GitHub remote: https://github.com/$github_username/factory-egypt.git"
echo ""

# Step 3: Push to GitHub
echo -e "${YELLOW}Step 3: Push Code to GitHub${NC}"
echo ""
echo "This will push all your commits to GitHub..."
echo ""

# Push main branch
git push -u origin main

if [ $? -eq 0 ]; then
    echo -e "${GREEN}===========================================${NC}"
    echo -e "${GREEN}✓ Success!${NC}"
    echo -e "${GREEN}===========================================${NC}"
    echo ""
    echo -e "${BLUE}Your repository is now on GitHub!${NC}"
    echo ""
    echo -e "Repository URL: ${GREEN}https://github.com/$github_username/factory-egypt${NC}"
    echo ""
    echo -e "${YELLOW}Next Steps:${NC}"
    echo "1. Continue with Phase 2: Backend API development"
    echo "2. Set up GitHub Actions for CI/CD"
    echo "3. Configure your VPS deployment"
else
    echo -e "${RED}===========================================${NC}"
    echo -e "${RED}✗ Push Failed!${NC}"
    echo -e "${RED}===========================================${NC}"
    echo ""
    echo -e "${YELLOW}Troubleshooting:${NC}"
    echo "1. Make sure you created the GitHub repository"
    echo "2. Check your GitHub credentials"
    echo "3. Verify the repository URL"
    echo "4. Make sure you're on the correct branch (main)"
    exit 1
fi

echo ""
echo -e "${BLUE}===========================================${NC}"
