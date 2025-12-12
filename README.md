# Newapp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Deployment to GitHub Pages

This project is configured to automatically deploy to GitHub Pages using GitHub Actions.

### First-Time Setup:

1. **Push the workflow file**: Make sure `.github/workflows/deploy.yml` is committed and pushed to your repository.

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click on **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions** (not "Deploy from a branch")
   - The workflow will automatically deploy when you push to the `main` branch

3. **Routing Configuration**:
   - The app is configured to use **hash-based routing** (`/#/dashboard` instead of `/dashboard`)
   - This ensures compatibility with GitHub Pages static hosting
   - URLs will look like: `https://yourusername.github.io/repository-name/#/dashboard`
   - If you want clean URLs (without `#`), you would need a custom 404.html redirect (more complex setup)

### Automatic Deployment:

- Every push to the `main` branch will automatically build and deploy your app
- Check the **Actions** tab in your GitHub repository to see deployment status
- Your site will be available at: `https://yourusername.github.io/repository-name/`

### Manual Deployment:

You can also manually trigger deployment by:
- Going to **Actions** tab → Select the workflow → Click **Run workflow**

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
