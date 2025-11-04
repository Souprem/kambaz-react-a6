# Deployment Guide for Kambaz Next.js Application

## Prerequisites

1. GitHub account
2. Vercel account (sign up at https://vercel.com)
3. Git installed on your local machine

## Step 1: Push to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
# If you haven't set up a remote repository yet
git remote add origin https://github.com/YOUR_USERNAME/kambaz-next-js.git

# Push the a4 branch
git push -u origin a4

# Also push main/master branch
git checkout main  # or master
git merge a4
git push origin main  # or master
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. Go to https://vercel.com and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)
5. Click "Deploy"

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run from project root)
vercel

# For production deployment
vercel --prod
```

## Step 3: Enable Branch Deployments

To deploy all branches (including `a4`) to separate URLs:

1. Go to your project in Vercel Dashboard
2. Click on "Settings"
3. Go to "Git" section
4. Under "Ignored Build Step", make sure it's not set to ignore branches
5. Under "Production Branch", set your main branch (usually `main` or `master`)
6. Go to "Deployments" and verify that the `a4` branch is deployed

The a4 branch will be available at:
```
https://your-project-name-a4.vercel.app
```

or 

```
https://your-project-name-git-a4-your-username.vercel.app
```

## Step 4: Verify Deployment

After deployment, test the following:

### Essential Features to Test:

1. **Landing Page**: Should redirect to Dashboard
2. **Labs Page** (`/Labs`):
   - Shows your name and section
   - Links to Lab 4
   - Links to Kambaz
   - Links to GitHub repository
3. **Lab 4** (`/Labs/Lab4`):
   - All event handling examples work
   - State management examples work
   - Redux examples work
   - TodoList works
4. **Kambaz** (`/Dashboard`):
   - Sign in with test users
   - View courses
   - Add/Edit/Delete courses (Faculty only)
5. **Courses** (`/Courses/[cid]/...`):
   - Navigate to a course
   - View modules
   - Add/Edit/Delete modules (Faculty only)
   - View assignments
   - Add/Edit/Delete assignments (Faculty only)
   - View grades

### Test Users:
- **Student**: alice / alice123
- **Faculty**: bob / bob123
- **Admin**: admin / admin123

## Step 5: Submit Assignment

After successful deployment:

1. Get the URL of your a4 branch deployment
2. Verify the Labs page shows:
   - Your full name (Joel Brook)
   - Your section (01)
   - Link to Lab 4
   - Link to Kambaz
   - Link to GitHub repository (with id="wd-github")
3. Submit the Vercel URL to Canvas

Example submission:
```
Vercel URL: https://kambaz-next-js-a4.vercel.app
GitHub Repo: https://github.com/YOUR_USERNAME/kambaz-next-js
```

## Troubleshooting

### Build Fails

If the build fails on Vercel:

1. Check the build logs in Vercel dashboard
2. Make sure all dependencies are in package.json
3. Ensure the build works locally: `npm run build`
4. Check for TypeScript errors: `npm run build`

### Branch Not Deploying

If the a4 branch isn't automatically deploying:

1. Go to Project Settings → Git
2. Ensure "Ignored Build Step" is not blocking the branch
3. Try pushing a new commit to the branch
4. Manually trigger a deployment from the Vercel dashboard

### Environment Issues

If you encounter runtime errors:

1. Check browser console for errors
2. Verify all imports are correct
3. Ensure Bootstrap CSS is loading
4. Check that Redux store is properly configured

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Git Branch Workflow](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)

## Support

If you encounter issues:
1. Check the Vercel build logs
2. Review the browser console for errors
3. Verify your code builds locally
4. Check GitHub Actions (if configured)

