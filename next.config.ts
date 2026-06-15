import type { NextConfig } from "next";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repositoryName = process.env.GITHUB_REPOSITORY?.replace(/.*\//, "") ?? "";
const isUserOrOrgPagesSite = repositoryName.endsWith(".github.io");
const basePath =
  isGitHubActions && !isUserOrOrgPagesSite && repositoryName
    ? `/${repositoryName}`
    : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  reactCompiler: true,
};

export default nextConfig;
