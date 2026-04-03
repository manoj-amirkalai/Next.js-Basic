import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable the React compiler for development builds
  // This can improve performance by using the new React compiler during development. 
  // removed useCallback and useMemo from the development build, which can lead to faster refreshes and improved error handling.
  // Example benefits include faster refreshes and improved error handling.
  // Note: This is an experimental feature and may have some issues, so use it with caution
  reactCompiler: true,
  /* config options here */
  experimental: {
    // Enable the Turbopack file system cache for development builds
    // This can improve performance by caching file system operations during development
    // Note: This is an experimental feature and may have some issues, so use it with caution
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
