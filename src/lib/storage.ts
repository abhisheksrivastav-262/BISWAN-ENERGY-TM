import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

export interface DealershipApplication {
  refNumber: string;
  createdAt: string;
  status: "Submitted" | "Under Review" | "Site Survey Scheduled" | "Approved" | "Rejected";
  // Applicant
  fullName: string;
  fatherName: string;
  dob: string;
  mobile: string;
  whatsapp: string;
  email: string;
  residentialAddress: string;
  city: string;
  state: string;
  pinCode: string;
  // Professional
  education: string;
  occupation: string;
  businessExperience: string;
  businessEntityType: string;
  // Land
  landOwnershipType: string;
  siteLocation: string;
  siteState: string;
  district: string;
  plotDimensions: string;
  landArea: string;
  roadCategory: string;
  // Investment
  preferredModel: string;
  investmentCapacity: string;
  financingRequirement: string;
  preferredContactTime: string;
  message?: string;
  // Uploaded file names
  documents: Record<string, string>;
  emailNotificationStatus: "sent" | "smtp_not_configured" | "failed";
}

export interface ContactEnquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface CareerApplication {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  appliedRole: string;
  preferredLocation: string;
  totalExperience: string;
  resumeFile?: string;
}

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  await ensureDirs();
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  await ensureDirs();
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function saveUploadedFile(
  refOrId: string,
  fieldKey: string,
  file: File
): Promise<string> {
  await ensureDirs();
  const folder = path.join(UPLOADS_DIR, refOrId.replace(/[^a-zA-Z0-9_-]/g, ""));
  await fs.mkdir(folder, { recursive: true });
  const safeName = `${fieldKey}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(folder, safeName), buffer);
  return safeName;
}

export function getUploadedFilePath(refOrId: string, filename: string): string {
  const safeFolder = refOrId.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeFile = path.basename(filename);
  return path.join(UPLOADS_DIR, safeFolder, safeFile);
}

export async function getApplications(): Promise<DealershipApplication[]> {
  return readJsonFile<DealershipApplication[]>("applications.json", []);
}

export async function saveApplication(app: DealershipApplication): Promise<void> {
  const list = await getApplications();
  list.unshift(app);
  await writeJsonFile("applications.json", list);
}

export async function updateApplicationStatus(
  refNumber: string,
  status: DealershipApplication["status"]
): Promise<DealershipApplication | null> {
  const list = await getApplications();
  const idx = list.findIndex((a) => a.refNumber === refNumber);
  if (idx === -1) return null;
  list[idx].status = status;
  await writeJsonFile("applications.json", list);
  return list[idx];
}

export async function saveContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const list = await readJsonFile<ContactEnquiry[]>("contacts.json", []);
  list.unshift(enquiry);
  await writeJsonFile("contacts.json", list);
}

export async function saveCareerApplication(app: CareerApplication): Promise<void> {
  const list = await readJsonFile<CareerApplication[]>("careers.json", []);
  list.unshift(app);
  await writeJsonFile("careers.json", list);
}
