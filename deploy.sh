#!/bin/bash
echo "Setting up remote..."
git remote set-url origin https://github.com/Adithya27adi/Adithya_Portfolio.git || git remote add origin https://github.com/Adithya27adi/Adithya_Portfolio.git

echo "Staging changes..."
git add .

echo "Committing..."
git commit -m "Update portfolio for Adithya Kundar"

echo "Pushing code to GitHub (You may be asked to sign in)..."
git push -u origin main

echo "Deploying to GitHub Pages..."
npm run deploy

echo "Done! Your website should be live at https://adithyaku.github.io/Adithya_Portfolio/"
