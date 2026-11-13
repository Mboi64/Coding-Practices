function getExtension(filename) {
  return filename.includes(".") &&
    filename.lastIndexOf(".") !== filename.length - 1
    ? filename.substring(filename.lastIndexOf(".") + 1)
    : "none";
}

console.log(getExtension("document.txt"));
console.log(getExtension("README"));
console.log(getExtension("image.PNG"));
console.log(getExtension("image.PNG"));
console.log(getExtension(".gitignore"));
console.log(getExtension("archive.tar.gz"));
console.log(getExtension("final.draft."));
