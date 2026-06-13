# Git Setup & Push Guide

This guide helps you set up git properly and push your code to a repository you own.

## Option 1: Create Your Own Fork (Recommended)

If this is someone else's repository and you want to work on it:

1. **Fork the Repository**
   - Go to https://github.com/kantladivyasri/MERN_MAJOR_PROJECT_STUDENT-PERFORMANCE-MANAGEMENT
   - Click "Fork" button (top right)
   - This creates a copy in your own GitHub account

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/MERN_MAJOR_PROJECT_STUDENT-PERFORMANCE-MANAGEMENT.git
   ```

3. **Configure Remote**
   ```bash
   cd MERN_MAJOR_PROJECT_STUDENT-PERFORMANCE-MANAGEMENT
   
   # View current remote
   git remote -v
   
   # Remove old remote (optional)
   git remote remove origin
   
   # Add your fork as origin
   git remote add origin https://github.com/YOUR_USERNAME/MERN_MAJOR_PROJECT_STUDENT-PERFORMANCE-MANAGEMENT.git
   ```

4. **Push Your Code**
   ```bash
   git push -u origin master
   ```

---

## Option 2: Create a New Repository

If you want to start fresh:

1. **Create New GitHub Repository**
   - Go to https://github.com/new
   - Repository name: `smart-learning-placement-system`
   - Description: "MERN application for course management and job placement"
   - Choose Public or Private
   - Click "Create repository"

2. **Initialize Local Repository**
   ```bash
   cd smart-learning-placement-system
   
   # Remove old git history (if needed)
   rm -rf .git
   
   # Initialize new repo
   git init
   git add .
   git commit -m "Initial commit: MERN application with MongoDB integration"
   ```

3. **Add Remote**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/smart-learning-placement-system.git
   git branch -M main
   git push -u origin main
   ```

---

## Option 3: Fix Current Repository Access

If you have permission to be added as collaborator:

1. **Ask Repository Owner**
   - Contact kantladivyasri
   - Request collaborator access on GitHub
   - They add you in Settings → Collaborators

2. **Once Added, Update Remote**
   ```bash
   git remote -v
   # Check current remote
   ```

---

## Git Configuration

Set up your git identity:

```bash
# One-time setup
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify configuration
git config --global user.name
git config --global user.email
```

---

## Authentication Setup

### Option A: HTTPS with Personal Access Token (Recommended)

1. **Create Personal Access Token**
   - GitHub Settings → Developer settings → Personal access tokens
   - Click "Generate new token"
   - Scopes: Select `repo` (full control of private repositories)
   - Click "Generate token"
   - Copy and save the token securely

2. **Use Token for Authentication**
   ```bash
   # When pushing, use:
   git push origin master
   
   # Then enter:
   # Username: YOUR_GITHUB_USERNAME
   # Password: YOUR_PERSONAL_ACCESS_TOKEN
   ```

3. **Save Credentials (Optional)**
   ```bash
   # Windows (Git Bash)
   git config --global credential.helper wincred
   
   # Or use store (less secure, not recommended)
   git config --global credential.helper store
   ```

### Option B: SSH (More Secure)

1. **Generate SSH Key**
   ```bash
   ssh-keygen -t ed25519 -C "your.email@example.com"
   # Press Enter for default file
   # Enter a passphrase (optional)
   ```

2. **Add SSH Key to GitHub**
   - GitHub Settings → SSH and GPG keys
   - Click "New SSH key"
   - Title: "My Windows Computer"
   - Paste contents of `~/.ssh/id_ed25519.pub`
   - Click "Add SSH key"

3. **Test SSH Connection**
   ```bash
   ssh -T git@github.com
   ```

4. **Update Repository Remote to Use SSH**
   ```bash
   git remote remove origin
   git remote add origin git@github.com:YOUR_USERNAME/repo-name.git
   git push -u origin master
   ```

---

## Common Git Commands

```bash
# Check status
git status

# View recent commits
git log --oneline -5

# View branches
git branch -a

# Create new branch
git branch feature/new-feature
git checkout feature/new-feature

# Or create and switch in one command
git checkout -b feature/new-feature

# Stage changes
git add .

# Commit changes
git commit -m "Describe your changes here"

# Push to remote
git push origin master

# Pull latest changes
git pull origin master

# View remote configuration
git remote -v

# Update remote URL
git remote set-url origin https://github.com/NEW_USERNAME/repo.git
```

---

## Pushing This Project

Once you have your own repository set up:

```bash
# 1. Navigate to project directory
cd c:\Users\Dell\OneDrive\Desktop\smart-learning-placement-system\smart-learning-placement-system

# 2. Check current status
git status

# 3. Add all changes
git add .

# 4. Commit changes
git commit -m "Complete MongoDB integration and project setup"

# 5. Update remote if needed
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 6. Push to your repository
git push -u origin master
# or for new repo:
git push -u origin main
```

---

## Troubleshooting

### "Permission denied to kantladivyasri"
- You don't have write access to that repository
- Solution: Create your own fork or new repository (see options above)

### "Failed to authenticate"
- Check your GitHub credentials
- Verify personal access token is valid
- Regenerate token if expired

### "Remote origin not found"
- Add remote: `git remote add origin <URL>`

### "Cannot push to remote"
- Verify you have write permissions
- Check internet connection
- Try: `git push --set-upstream origin master`

---

## Next Steps

1. Choose one setup option above
2. Configure git authentication
3. Push your code with: `git push origin master`
4. Share the repository URL

Your project will then be backed up on GitHub and ready for collaboration or deployment!
