export interface CommunityStudent {
  id: string;
  name: string;
  email: string;
  department: string;
  institution: string;
  position: string;
  batch: 'Batch 01' | 'Batch 02' | 'Batch 03';
}

interface RawStudentInput {
  name?: unknown;
  email?: unknown;
  department?: unknown;
  institution?: unknown;
  position?: unknown;
  batch?: unknown;
}

function cleanField(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

function sanitizeStudents(rows: RawStudentInput[]): CommunityStudent[] {
  return rows.map((row, idx) => ({
    id: `stu-${String(idx + 1).padStart(3, '0')}`,
    name: cleanField(row.name),
    email: cleanField(row.email),
    department: cleanField(row.department),
    institution: cleanField(row.institution),
    position: cleanField(row.position),
    batch:
      row.batch === 'Batch 01' || row.batch === 'Batch 02' || row.batch === 'Batch 03'
        ? row.batch
        : 'Batch 01'
  }));
}

const RAW_STUDENTS: RawStudentInput[] = [
  { name: 'Md Shahriar Shuvo', email: 'shuvoshahriar558@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Sadia', email: 'sadiazahin4@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Mirza Nafeul Islam', email: 'mirzanafeul@gmail.com', department: 'Pharmacy', institution: 'University Of Rajshahi', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'Montasirul Islam Jihan', email: 'abcmontasir@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Azizul Sheik', email: 'azizulsheik03@gmail.com', department: 'Pharmacy', institution: 'University Of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Tithipriya Debnath', email: 'tithi1638@gmail.com', department: 'Biochemistry and Molecular Biology', institution: 'University of Rajshahi', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Md Robiul Islam', email: 'inforobiul.islame@gmail.com', department: 'Microbiology', institution: 'Rajshahi University', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Sharmin Sultana', email: 'mimsharmin277@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Marufa Zahan Mim', email: 'zahanmz@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Khalid Hasan sourov', email: 'meerkhalidhasansourov@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Md.Ruhul Amin Piyas', email: 'ruhulaminpiyas@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Farjana Yesmin Heya', email: 'farjanahiya555@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Md. Aslam Sheikh', email: 'md.aslamsheikh19@gmail.com', department: 'Pharmacy', institution: 'Khwaja Yunus Ali University', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'Mst. Jannatul Mewa', email: 'jannatulmewa127@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'Mst.Abida Sultana', email: 'abidasultana26138@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Israt Jahan Ela', email: 'isratela780@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Naema Khatun', email: 'naemakhatun1058@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Mst. Nusrat Khanam', email: 'nusratjahanmitu1326@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'F. M. Al-Amin Kaisar', email: 'kaisar.ru@gmail.com', department: 'Pharmacy', institution: 'Kuwait Armed Forces', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'MD ABU BAKOR SIDDIK', email: 'abubakorpharmacy@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Tabassum', email: 'satusbd2026@gmail.com', department: 'Biochemistry', institution: 'RU', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Md. Shahria Islam', email: 'shahriaislam600@gmail.com', department: 'Pharmacy', institution: 'State University of Bangladesh', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Kamrun Nahar sraboni', email: 'Kamrunnaharsraboni84@gmail.com', department: 'Microbiology', institution: 'Jahangirnagar University', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Md. Anwarul Haque', email: 'anwarulhaque@ru.ac.bd', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Professional/Job Holders', batch: 'Batch 01' },
  { name: 'Mst.Iffat Jahan Ayshr', email: 'Iffatayshe13@gmail.com', department: 'pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'SAIMON AHOMED SHIHAB', email: 'saimonahmedshihab2005@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Shahariar Mahamud', email: 'shahariarma139@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: '', batch: 'Batch 01' },
  { name: 'Mukul Lal Ray', email: 'mukullalray@gmail.com', department: 'Pharmacy', institution: 'University Of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Md Sanaul Islam', email: 'sanaulrishad@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: '', batch: 'Batch 01' },
  { name: 'Saifullah Al Masif', email: 'saifullahmasif0@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Bachelor Student', batch: 'Batch 01' },
  { name: 'Jannatul Mawa', email: 'jmawa26146@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: "Master's Student", batch: 'Batch 01' },
  { name: 'Ahad Ahamed', email: 'ahamedahad@gmail.com', department: 'Pharmacy', institution: 'Dhaka University', position: 'Professional', batch: 'Batch 02' },
  { name: 'Mir Mymona Akter', email: 'mymunamir3@gmail.com', department: 'Pharmacy', institution: 'State university of Bangladesh', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Robiul Islam', email: 'robiulislam0240@gmail.com', department: 'Botany', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Mongurul karim Rupom', email: 'mkrupom7@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Professional', batch: 'Batch 02' },
  { name: 'Utsa Saha', email: 'utsa4441@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Ariful Islam', email: 'arifulislamru29@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Student', batch: 'Batch 02' },
  { name: 'Sirajum Monira', email: 'sirajummonira1216@gmail.com', department: 'Pharmacy', institution: 'Islamic University', position: 'Student', batch: 'Batch 02' },
  { name: 'Umma Habiba Omi', email: 'Omiumme024@gmail.com', department: 'Pharmacy', institution: 'University of Asia Pacific', position: 'Student', batch: 'Batch 02' },
  { name: 'Syed Raihanul Huda', email: 'raihanasif2003@gmail.com', department: 'Pharmacy', institution: 'Dhaka International University', position: 'Student', batch: 'Batch 02' },
  { name: 'Kawsar Rahman', email: 'kawsar.2309011@bau.edu.bd', department: 'Bioinformatics Engineering', institution: 'Bangladesh Agricultural University, Mymenshing', position: 'Student', batch: 'Batch 02' },
  { name: 'Adil Bin Ashraf', email: 'adilbinashraf29@gmail.com', department: 'Department of Pharmacy', institution: 'R. P. Shaha University', position: 'Student', batch: 'Batch 02' },
  { name: 'Marina Yesmin', email: 'marinayesmin654@gmail.com', department: 'Pharmacy', institution: 'Manarat international university', position: 'Student', batch: 'Batch 02' },
  { name: 'Irin Sultana Anika', email: 'irinsultanaanika355@gmail.com', department: 'Botany', institution: 'Rajshahi College', position: 'Student', batch: 'Batch 02' },
  { name: 'Mst. Suraiya Khatun', email: 'suraiya25ru@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Professional', batch: 'Batch 02' },
  { name: 'Md:Habibur Rahman', email: 'habiburrahman2003hh@gmail.com', department: 'Pharmacy department', institution: 'Rajshahi university', position: 'Student', batch: 'Batch 02' },
  { name: 'ABU BOKKOR SIDDIK', email: 'siddik128932@gmail.com', department: 'Pharmacy', institution: 'University Of Rajshahi', position: 'Student', batch: 'Batch 02' },
  { name: 'Api kalower', email: 'apikalower@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Student', batch: 'Batch 02' },
  { name: 'Nazifa Rounak Ushna', email: 'feorellafiroza@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Al Amin', email: 'alamin107896@gmail.com', department: 'Pharmacy', institution: 'University of Information Technology and Sciences', position: '', batch: 'Batch 02' },
  { name: 'Md.Ismail Kabir', email: 'ismailkabir0521@gmail.com', department: 'Pharmacy', institution: 'University of information technology and sciences (UITS)', position: 'Student', batch: 'Batch 02' },
  { name: 'Sree. Karma Tigga', email: 'karmatigga52@gmail.com', department: '', institution: '', position: '', batch: 'Batch 02' },
  { name: 'Arin Akther Purne', email: '2121661005@uits.edu.bd', department: 'Pharmacy', institution: 'University Of Information Technology & Sciences', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Zahirul Islam', email: 'rafirupharmacy26@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Professional', batch: 'Batch 02' },
  { name: 'Md. Izazul Haque', email: 'izazul.201315@s.pust.ac.bd', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Fabiha', email: 'fabiharahman036@gmail.com', department: 'Pharmacy', institution: 'R.P. Shaha  University', position: 'Student', batch: 'Batch 02' },
  { name: 'Mehrin Hossain Rania', email: 'mehrinrania18012004@gmail.com', department: 'Pharmacy', institution: 'R.P Shaha University', position: 'Student', batch: 'Batch 02' },
  { name: 'Md.Abu Raihan', email: 'drraihan2020@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Samia Afroj Bely', email: 'samiaafroj1bely24@gmail.com', department: 'Zoology', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 02' },
  { name: 'HASNAT JAHAN', email: 'hasnatjahan9500@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Toma Ghosh', email: 'tomaghosh670@gmail.com', department: 'Pharmacy', institution: 'Pabna university of science and technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Jannatul Ferdows pria', email: 'priapust21@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Jannatul Ferdows Pria', email: 'priapust21@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Toma Ghosh', email: 'tomaghosh670@gmail.com', department: 'Pharmacy', institution: 'Pabna university of science and technology', position: 'Student', batch: 'Batch 02' },
  { name: 'Syeda Maliha Shafiaz Papri', email: 'smalihasp9@gmail.com', department: 'Pharmacy', institution: 'University of Information Technology and Sciences (UITS)', position: 'Student', batch: 'Batch 02' },
  { name: 'Md. Nazmul Hossain', email: 'shihabhasan140203@gmail.com', department: 'Pharmacy', institution: 'University of Information Technology and Sciences (UITS)', position: 'Student', batch: 'Batch 02' },
  { name: 'Zabir Bin Zulfikar', email: 'zbz047380@gmail.com', department: 'Microbiology', institution: 'Jahangirnagar University', position: 'Student', batch: 'Batch 02' },
  { name: 'Ashura Bari Rimzim', email: 'ashurabaririmzim@gmail.com', department: 'Microbiology', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 02' },
  { name: 'Sept 1', email: '', department: '', institution: '', position: '', batch: 'Batch 02' },
  { name: 'Md.Ruhul Amin Piyas', email: 'ruhulaminpiyas@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Jannatul Naim Eti', email: 'jn5752671@gmail.com', department: 'Biochemistry and molecular biology', institution: 'University of rajsahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Md. Shahriar Shuvo', email: 'shuvoshahriar558@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Ashura Bari Rimzim', email: 'ashurabaririmzim@gmail.com', department: 'Microbiology', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Syeda Rehenuma SAbrin', email: 'rehnumasabrin970@gmail.com', department: 'pharmacy', institution: 'Univercity of chittagong', position: 'Student', batch: 'Batch 03' },
  { name: 'Mst. Bobita Yeasmin', email: 'bobitay74@gmail.com', department: 'Pharmacy', institution: 'Manarat International University', position: 'Professional', batch: 'Batch 03' },
  { name: 'Mst. Jannatul Mewa', email: 'jannatulmewa127@gmail.com', department: 'Pharmacy', institution: 'Manarat International University', position: 'Professional', batch: 'Batch 03' },
  { name: 'Farjana Yesmin Heya', email: 'farjanahiya555@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Farjana Yesmin Heya', email: 'farjanahiya555@gmail.com', department: 'Pharmacy', institution: 'University of Rajshahi', position: 'Student', batch: 'Batch 03' },
  { name: 'Asifuzzaman Zisan', email: 'asifuzzamanzisan@gmail.com', department: 'Microbiology', institution: 'Gono University', position: 'Student', batch: 'Batch 03' },
  { name: 'Mahfuza', email: 'mahfuza@cou.ac.bd', department: 'Pharmacy', institution: 'Comilla University', position: 'Professional', batch: 'Batch 03' },
  { name: 'Mohammad Abu Saffat', email: 'saffata.s.samin2003@gmail.com', department: 'Pharmacy', institution: 'Noakhali Science and Technology University', position: 'Student', batch: 'Batch 03' },
  { name: 'Tanjima Akther Lisa', email: 'tanjmaakther.ru.56@gmail.com', department: 'Pharmacy', institution: 'Khwaja Yunus Ali University', position: 'Professional', batch: 'Batch 03' },
  { name: 'Saif Ahmed', email: 'sadab.ibban@yahoo.com', department: 'Pharmacy', institution: 'Chittagong University', position: 'Professional', batch: 'Batch 03' },
  { name: 'Esfar Raisa Raka', email: 'rakaraisa2222@gmail.con', department: 'Pharmacy', institution: 'Manarat International University', position: 'Student', batch: 'Batch 03' },
  { name: 'Tasmina Tabassum Shara', email: 'saratasminatabassum@gmail.com', department: 'Biochemistry and molecular Biology', institution: 'Rajshahi University', position: 'Student', batch: 'Batch 03' },
  { name: 'Mir mymuna', email: 'mymunamir3@gmail.com', department: 'Pharmacy', institution: 'State University of Bangladesh', position: 'Student', batch: 'Batch 03' },
  { name: 'Hazera Akter', email: 'hazeraakter200350@gmail.com', department: 'Pharmacy', institution: 'Manarat international University', position: 'Student', batch: 'Batch 03' },
  { name: 'Zakia Chowdhury Meem', email: 'meemzakiachowdhury@gmail.com', department: 'Pharmacy', institution: 'North South University', position: 'Student', batch: 'Batch 03' },
  { name: 'Mst Najnin Akter', email: 'najninriya87@gmail.com', department: 'Pharmacy', institution: 'Rajshahi University', position: 'Student', batch: 'Batch 03' },
  { name: 'Ahona Rahman', email: 'ahonarahman53@gmail.com', department: 'Biochemistry And Molecular Biology', institution: 'Mawlana Bhashani Science and Technology University', position: 'Student', batch: 'Batch 03' },
  { name: 'Most. Riazul Jannat Rima', email: 'riajuljannat319@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science & Technology', position: 'Student', batch: 'Batch 03' },
  { name: 'Md. Sahadat Hossain', email: 'sahadat.ph.pust@gmail.com', department: 'Pharmacy', institution: 'Pabna University of Science and Technology', position: 'Student', batch: 'Batch 03' },
  { name: 'Md Kamruzzaman', email: 'Kamrul.pust.2021@gmail.com', department: 'Pharmacy', institution: 'Pabna university of science and technology', position: 'Student', batch: 'Batch 03' },
  { name: 'Adiba Binte Razzak', email: 'adibatithi.razzak@gmail.com', department: 'Pharmacy', institution: 'Brac University', position: 'Student', batch: 'Batch 03' },
  { name: 'Kamrun Nahar Sraboni', email: 'Kamrunnharsraboni94@ gmail.com', department: 'Microbiology', institution: 'Jahangirnagar University', position: 'Student', batch: 'Batch 03' },
  { name: 'Safayet Abir', email: 'safayetabir70@gmail.com', department: 'Pharmacy', institution: 'Manarat International University', position: 'Student', batch: 'Batch 03' },
  { name: 'Mrinmoy Paul', email: 'mrinmoypaul688@gmail.com', department: 'Microbiology', institution: 'Jahangirnagar University', position: 'Student', batch: 'Batch 03' },
  { name: 'Tanvir Ahamed', email: 'iamtanvir11@gmail.com', department: 'Production', institution: 'Radiant Pharmaceuticals Ltd', position: 'Professional', batch: 'Batch 03' }
];

export const COMMUNITY_STUDENTS: CommunityStudent[] = sanitizeStudents(RAW_STUDENTS);
