import { writeFile, readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

export const save = async (data) => {
  const dirname = path.dirname(fileURLToPath(import.meta.url));
  // console.log('dirname', dirname);

  const filepath = path.resolve(dirname, '..', 'database.json');
  // console.log('filepath', filepath);

  const currentData = JSON.parse(await readFile(filepath));
  currentData.push(data);

  await writeFile(filepath, JSON.stringify(currentData));
};
