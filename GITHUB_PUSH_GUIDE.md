# 📤 How to Push Code to GitHub

## **Option 1: Using GitHub Desktop (Easiest)**

1. Download GitHub Desktop: https://desktop.github.com
2. Sign in with your GitHub account
3. Click "File" → "Clone Repository"
4. Select your `mirai-hono-lead-gen` repository
5. Click "Clone"
6. Open the folder in your terminal
7. Copy all files from `/home/code/lead-gen-automation` into this folder
8. In GitHub Desktop, you'll see all files as "Changes"
9. Click "Commit to main"
10. Click "Push origin"

**Done! Your code is on GitHub! ✅**

---

## **Option 2: Using Personal Access Token (HTTPS)**

### Step 1: Create Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: `mirai-hono-deployment`
4. Select scopes:
   - ✅ `repo` (full control of private repositories)
   - ✅ `workflow` (update GitHub Action workflows)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)

### Step 2: Push Code

Run these commands:

```bash
cd /home/code/lead-gen-automation

git remote remove origin 2>/dev/null || true

git remote add origin https://YOUR_TOKEN@github.com/rayyansadiq-ux/mirai-hono-lead-gen.git

git branch -M main

git push -u origin main
```

Replace `YOUR_TOKEN` with the token you just created.

**Example:**
```bash
git remote add origin https://ghp_abc123xyz@github.com/rayyansadiq-ux/mirai-hono-lead-gen.git
```

---

## **Option 3: Using SSH Key (Most Secure)**

### Step 1: Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "rayyansadiq@gmail.com"
```

Press Enter for all prompts (use default location and no passphrase).

### Step 2: Add SSH Key to GitHub

1. Copy your SSH key:
```bash
cat ~/.ssh/id_ed25519.pub
```

2. Go to: https://github.com/settings/keys
3. Click "New SSH key"
4. Paste your key
5. Click "Add SSH key"

### Step 3: Push Code

```bash
cd /home/code/lead-gen-automation

git remote remove origin 2>/dev/null || true

git remote add origin git@github.com:rayyansadiq-ux/mirai-hono-lead-gen.git

git branch -M main

git push -u origin main
```

---

## **Recommended: Option 1 (GitHub Desktop)**

It's the easiest and most user-friendly!

1. Download: https://desktop.github.com
2. Sign in
3. Clone your repository
4. Copy files
5. Commit and push

**That's it! ✅**

---

## **After Pushing to GitHub**

Once your code is on GitHub:

1. Go to: https://vercel.com
2. Click "Import Project"
3. Select your `mirai-hono-lead-gen` repository
4. Add environment variables
5. Click "Deploy"

Your system will be live at: `https://mirai-hono-lead-gen.vercel.app`

---

## **Troubleshooting**

**"fatal: could not read from remote repository"**
- Make sure your token/SSH key is correct
- Verify repository URL is correct

**"Permission denied"**
- Check your GitHub credentials
- Verify token has `repo` scope

**"Repository not found"**
- Make sure repository exists on GitHub
- Check username spelling

---

**Need help? Use Option 1 (GitHub Desktop) - it's the easiest! 🚀**
