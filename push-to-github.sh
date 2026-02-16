#!/bin/bash
# Run this to push your code to GitHub. You'll see each step.

set -e
cd "$(dirname "$0")"

echo "--- Step 1: Checking folder ---"
pwd
echo ""

echo "--- Step 2: git init ---"
git init
echo ""

echo "--- Step 3: git add . ---"
git add .
echo ""

echo "--- Step 4: git commit ---"
git commit -m "Initial commit" || echo "(commit may already exist, that's ok)"
echo ""

echo "--- Step 5: branch main ---"
git branch -M main
echo ""

echo "--- Step 6: remote (removing old one if exists) ---"
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/amal-droid-sketch/amal-clinic.git
git remote -v
echo ""

echo "--- Step 7: PUSH to GitHub (you may be asked for username + token) ---"
echo "Username: amal-droid-sketch"
echo "Password: use a Personal Access Token from GitHub (not your normal password)"
echo ""
git push -u origin main

echo ""
echo "Done! If you see no errors above, open: https://github.com/amal-droid-sketch/amal-clinic"
