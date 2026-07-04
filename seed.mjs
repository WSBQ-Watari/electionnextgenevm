import * as xlsx from 'xlsx';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data', 'students');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const generateData = (gender) => {
  const data = [];
  const names = gender === 'boy' 
    ? ['Rahul Kumar', 'Amit Singh', 'Vikram Sharma', 'Aryan Gupta', 'Siddharth Patel']
    : ['Priya Sharma', 'Neha Gupta', 'Anjali Desai', 'Riya Singh', 'Kavita Patel'];
  const fathers = ['Ramesh', 'Suresh', 'Dinesh', 'Kamlesh', 'Mahesh'];

  for (let i = 0; i < 50; i++) {
    const isBoy = gender === 'boy';
    const baseAdmn = isBoy ? 1000 : 2000;
    data.push({
      'Admission No.': `${baseAdmn + i}`,
      'Name': `${names[i % 5]} ${i}`,
      'Class': `10${['A', 'B', 'C'][i % 3]}`,
      'Roll No.': `${i + 1}`,
      'Father\'s Name': `${fathers[i % 5]} ${isBoy ? 'Kumar' : 'Sharma'}`,
    });
  }
  return data;
};

const createExcel = (filename, data) => {
  const ws = xlsx.utils.json_to_sheet(data);
  const wb = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(wb, ws, 'Students');
  xlsx.writeFile(wb, path.join(DATA_DIR, filename));
  console.log(`Created ${filename}`);
};

createExcel('boys_data.xlsx', generateData('boy'));
createExcel('girls_data.xlsx', generateData('girl'));
