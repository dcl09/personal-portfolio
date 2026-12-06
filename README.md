# Personal portfolio

<img width="1920" height="960" alt="image" src="https://github.com/user-attachments/assets/e3f40bf4-7b36-4085-913c-33d27a262a13" />

This portfolio presents my academic work, personal projects and experience.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js.

```sh
npm run typecheck
npm run build
npm run start
```

## Hosting and deployment

The portfolio is hosted on GitHub Pages at [daniellobo.dev](https://daniellobo.dev/).
The [deployment workflow](.github/workflows/nextjs.yml) builds and publishes the Next.js static export on pushes to `main`.

The [CV download](https://shiny-king-beaa.up202306056.workers.dev/CV_Daniel_Lobo.pdf) is hosted separately on Cloudflare Workers Static Assets.

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) tracks portfolio visits and page views.

## Quality checks and dependency updates

The [quality workflow](.github/workflows/quality.yml) runs Prettier, ESLint, and TypeScript checks on pushes and pull requests. Run the same checks locally with `npm run format:check`, `npm run lint`, and `npm run typecheck`.

[Dependabot](.github/dependabot.yml) checks npm packages and GitHub Actions weekly.

## License

The original source code is available under the [MIT License](LICENSE). Rights to portfolio text, photos, screenshots, and demo videos remain with their respective owners and are outside the MIT grant.

The [adapted timeline](components/ui/timeline-01-utils/SOURCE.md), [bundled fonts](public/fonts/bricolagegrotesque-OFL.txt), and [Devicon glyphs](THIRD_PARTY_NOTICES.md) retain their upstream licenses.
