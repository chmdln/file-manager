import fsPromises from 'node:fs/promises';


export async function ls(currDir) {
  try {
    const entries = await fsPromises.readdir(currDir, { withFileTypes: true });

    const directories = entries
      .filter(entry => entry.isDirectory())
      .map(entry => ({
        Name: entry.name,
        Type: 'directory',
      }))
      .sort((a, b) => a.Name.localeCompare(b.Name));

    const files = entries
      .filter(entry => entry.isFile())
      .map(entry => ({
        Name: entry.name,
        Type: 'file',
      }))
      .sort((a, b) => a.Name.localeCompare(b.Name));

    const result = [...directories, ...files];
    console.table(result);
  } catch (err) {
    console.error('Error reading directory:', err.message);
  }
}
