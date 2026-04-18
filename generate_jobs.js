const fs = require('fs');

const roles = [
  "Software Developer", "Web Developer", "Data Analyst", "AI/ML Engineer", "DevOps Engineer", "QA/Test Engineer",
  "Lab Technician", "Research Assistant", "Quality Analyst", "Teacher",
  "App Developer", "System Administrator",
  "Accountant", "Financial Analyst", "Banking Executive", "Auditor", "Tax Consultant",
  "HR Executive", "Marketing Executive", "Business Development Associate", "Sales Executive",
  "Technician", "Junior Engineer", "Supervisor", "Maintenance Engineer",
  "Manager", "Product Manager", "Marketing Manager", "HR Manager", "Business Analyst",
  "Electrician", "Mechanic", "Operator"
];

const cities = ["Chennai", "Hyderabad", "Coimbatore", "Bangalore", "Kochi", "Delhi", "Pune"];

// Specific company associations where it matters, fallback natively ensures variations
const companiesMap = {
  "Software Developer": ["TCS", "Infosys", "Wipro", "Zoho", "Freshworks", "Cred"],
  "Web Developer": ["TCS", "Infosys", "Wipro", "Tech Mahindra", "Razorpay"],
  "Data Analyst": ["Postman", "BrowserStack", "Chargebee", "TCS", "KPMG India"],
  "AI/ML Engineer": ["Microsoft India", "Google India", "Zoho", "Zomato", "Fractal Analytics"],
  "DevOps Engineer": ["Wipro", "Tech Mahindra", "Zoho", "Freshworks"],
  "QA/Test Engineer": ["Cognizant", "TCS", "Infosys", "Accenture"],
  "Lab Technician": ["Apollo Hospitals", "Dr. Lal PathLabs", "Metropolis", "SRL Diagnostics"],
  "Research Assistant": ["IISc", "CSIR", "DRDO", "Local Universities"],
  "Quality Analyst": ["Biocon", "TCS", "Infosys", "Reliance"],
  "Teacher": ["DPS International", "Kendriya Vidyalaya", "Narayana Schools", "Ryan International", "Byjus", "Vedantu"],
  "App Developer": ["Zoho", "Flipkart", "Swiggy", "Zomato"],
  "System Administrator": ["IBM India", "HCL", "Wipro", "TCS"],
  "Accountant": ["KPMG India", "Deloitte", "PwC", "EY", "Local CA Firm"],
  "Financial Analyst": ["HDFC Bank", "ICICI Bank", "Zerodha", "Groww", "Morgan Stanley"],
  "Banking Executive": ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Mahindra Bank"],
  "Auditor": ["Deloitte", "PwC", "EY", "KPMG India"],
  "Tax Consultant": ["ClearTax", "KPMG India", "PwC", "Deloitte"],
  "HR Executive": ["TCS", "Infosys", "Wipro", "Reliance", "Tata Motors"],
  "Marketing Executive": ["Ogilvy", "GroupM", "Dentsu", "Reliance Retail"],
  "Business Development Associate": ["Byjus", "Unacademy", "Zomato", "Swiggy", "Oyo"],
  "Sales Executive": ["Maruti Suzuki", "HUL", "ITC", "Reliance Digital"],
  "Technician": ["Samsung", "LG Service", "Voltas", "Blue Star"],
  "Junior Engineer": ["L&T", "Tata Power", "Adani Power", "Reliance Infrastructure"],
  "Supervisor": ["Manufacturing Corp", "Tata Steel", "JSW Steel"],
  "Maintenance Engineer": ["Godrej", "Bosch", "Siemens"],
  "Manager": ["Reliance Industries", "Tata Sons", "Aditya Birla Group"],
  "Product Manager": ["Flipkart", "Zoho", "Freshworks", "Paytm"],
  "Marketing Manager": ["HUL", "ITC", "Procter & Gamble", "Nestle"],
  "HR Manager": ["Infosys", "Wipro", "TCS", "Accenture"],
  "Business Analyst": ["McKinsey", "BCG", "Deloitte", "TCS"],
  "Electrician": ["Urban Company", "Siemens Servicing", "L&T Construction"],
  "Mechanic": ["Maruti Service", "Hyundai Service", "Local Garages", "Royal Enfield Service"],
  "Operator": ["Manufacturing Plant", "Textile Mill", "Local Factory"]
};

// Generic name generators guarantee virtually unlimited unique company variations
const genericPrefixes = ["Global", "Apex", "Nova", "Summit", "Prime", "Elite", "Pioneer", "Alpha", "NextGen", "Dynamic", "Vision", "Core", "Nexus", "Stellar", "Quantum", "Universal", "Modern", "United"];
const genericSuffixes = ["Solutions", "Corp", "Enterprises", "Group", "Services", "Industries", "Partners", "Holdings", "Networks", "Ventures", "Systems", "Alliance"];

function generateCompany(role) {
  let possibleCompanies = companiesMap[role] || [];
  // 30% chance to use an iconic company map, 70% chance to generate a synthetic company name
  if (Math.random() < 0.3 && possibleCompanies.length > 0) {
    return possibleCompanies[Math.floor(Math.random() * possibleCompanies.length)];
  }
  let prefix = genericPrefixes[Math.floor(Math.random() * genericPrefixes.length)];
  let suffix = genericSuffixes[Math.floor(Math.random() * genericSuffixes.length)];
  return prefix + " " + suffix;
}

const skillsMap = {
  "Software Developer": ["Java", "Python", "C++", "JavaScript", "Algorithms"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  "Data Analyst": ["Excel", "SQL", "Python", "Tableau", "PowerBI"],
  "AI/ML Engineer": ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Mathematics"],
  "DevOps Engineer": ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
  "QA/Test Engineer": ["Selenium", "Testing", "Java", "Automation", "Manual Testing"],
  "Lab Technician": ["Lab Equipment", "Biology", "Chemistry", "Analysis", "Reporting"],
  "Research Assistant": ["Research", "Data Collection", "Academic Writing", "Analysis"],
  "Quality Analyst": ["Quality Assurance", "Testing", "Reporting", "Process Improvement"],
  "Teacher": ["Teaching", "Communication", "Subject Matter Expert", "Lesson Planning"],
  "App Developer": ["Android", "iOS", "Flutter", "React Native", "Java", "Swift"],
  "System Administrator": ["Linux", "Windows Server", "Networking", "Troubleshooting", "VMware"],
  "Accountant": ["Tally", "Accounting", "GST", "Excel", "Taxation"],
  "Financial Analyst": ["Finance", "Modeling", "Forecasting", "Excel", "Data Analysis"],
  "Banking Executive": ["Banking", "Customer Service", "Sales", "Finance", "Operations"],
  "Auditor": ["Auditing", "Accounting", "Compliance", "Taxation", "Reporting"],
  "Tax Consultant": ["Taxation", "Law", "Finance", "Consulting", "Compliance"],
  "HR Executive": ["Recruitment", "HR Policies", "Communication", "Onboarding", "Payroll"],
  "Marketing Executive": ["Marketing", "SEO", "Social Media", "Campaigns", "Communication"],
  "Business Development Associate": ["Sales", "B2B", "Communication", "Lead Generation", "Negotiation"],
  "Sales Executive": ["Sales", "Communication", "Target Achiever", "Field Sales", "CRM"],
  "Technician": ["Repair", "Maintenance", "Troubleshooting", "Hardware", "Tools"],
  "Junior Engineer": ["Engineering", "AutoCAD", "Design", "Project Execution", "Technical Documentation"],
  "Supervisor": ["Operations", "Management", "Leadership", "Planning", "Quality Control"],
  "Maintenance Engineer": ["Maintenance", "Mechanical", "Electrical", "Troubleshooting", "Safety"],
  "Manager": ["Management", "Leadership", "Strategy", "Operations", "Communication"],
  "Product Manager": ["Product Management", "Agile", "Roadmapping", "Strategy", "User Research"],
  "Marketing Manager": ["Marketing Strategy", "Leadership", "Campaigns", "SEO", "Analytics"],
  "HR Manager": ["HR Management", "Leadership", "Talent Acquisition", "Employee Relations", "Payroll"],
  "Business Analyst": ["Business Analysis", "Requirements Gathering", "SQL", "Data Analysis", "Communication"],
  "Electrician": ["Wiring", "Electrical", "Maintenance", "Testing", "Safety"],
  "Mechanic": ["Repair", "Automotive", "Tools", "Maintenance", "Diagnostics"],
  "Operator": ["Machinery", "Operations", "Safety", "Production", "Monitoring"]
};

let jobs = [];
let idCounter = 1;

roles.forEach(role => {
  cities.forEach(city => {
    // Generate 30 jobs per role per city
    for(let i=0; i<30; i++) {
        let company = generateCompany(role);
        let salaryRange = Math.floor(Math.random() * 10) + 3; // 3 to 13 
        let salary = "₹" + salaryRange + ",00,000 - ₹" + (salaryRange + 4) + ",00,000 LPA";
        
        // Pick 4 unique random skills
        let roleSkills = skillsMap[role] || ["Communication", "Teamwork"];
        let selectSkills = [...roleSkills].sort(() => 0.5 - Math.random()).slice(0, 4);

        jobs.push({
            id: "job-" + String(idCounter).padStart(5, '0'),
            title: role,
            company: company,
            location: city + ", India",
            salary: salary,
            skills: selectSkills,
            description: `We are looking for a dedicated ${role} to join our esteemed team at ${company} expanding within ${city}. Apply now.`,
            apply_link: `https://www.${company.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`
        });
        idCounter++;
    }
  });
});

const content = "const MOCK_JOBS = " + JSON.stringify(jobs, null, 2) + ";\n\nwindow.MOCK_JOBS = MOCK_JOBS;";
fs.writeFileSync('js/data.js', content);
console.log(`Generated ${jobs.length} rigorous jobs tailored for all degrees across ${roles.length} roles!`);
