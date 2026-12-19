export default {
  build: {
    rollupOptions: {
      onwarn(warn, log) {
        if (warn.code !== "MODULE_LEVEL_DIRECTIVE") log(warn);
      },
    },
  },
  base: "./",
};
