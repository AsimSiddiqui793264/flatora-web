import { User } from "../models/user.models.js";
import { Property } from "../models/property.models.js";
import { ROLES, VERIFICATION } from "../constants.js";

export const ensureAdmin = async () => {
  const email = (process.env.ADMIN_EMAIL || "admin@flatora.app").toLowerCase();
  if (await User.exists({ email })) return;
  await User.create({ name: "Flatora Admin", email, role: ROLES.ADMIN, password: process.env.ADMIN_PASSWORD || "Password123" });
};

// Fills an empty database with Karachi demo accounts and listings. Turn off with SEED_DEMO_DATA=false.
export const seedDemoData = async () => {
  if (process.env.SEED_DEMO_DATA === "false" || (await User.exists({ role: { $ne: ROLES.ADMIN } }))) return;
  const password = "Password123";
  const broker = (name, email, phone, extra) => ({ name, email, phone, password, role: ROLES.BROKER, ver: VERIFICATION.VERIFIED, ...extra });
  const [, a, b, c] = await User.create([
    { name: "Ayesha Khan", email: "tenant@flatora.app", phone: "+92 300 4123456", password, role: ROLES.TENANT },
    broker("Tariq Mahmood", "broker1@flatora.app", "+92 321 9876543", { agency: "Crescent Estate & Homes", addr: "Khayaban-e-Shamsheer, DHA Phase 5, Karachi", areas: "DHA, Clifton, Bahadurabad", years: 7, bio: "Verified family apartments across DHA and Clifton." }),
    broker("Bilal Ahmed", "broker2@flatora.app", "+92 333 5544332", { agency: "Campus Living Associates", addr: "Block 13-D, Gulshan-e-Iqbal, Karachi", areas: "Gulshan-e-Iqbal, Gulistan-e-Johar, North Nazimabad", years: 5, bio: "Student hostels, bachelor flats and single rooms near universities." }),
    broker("Sana Farooq", "broker3@flatora.app", "+92 345 7788990", { agency: "PECHS Residency Advisors", addr: "Tariq Road, PECHS, Karachi", areas: "PECHS, Bahadurabad, North Nazimabad", years: 3, bio: "Girls hostels and secure private rooms." }),
  ]);
  const p = (br, title, cat, tt, rent, adv, fee, bed, bath, fur, gas, am, area, lat, lng, perm, desc) => ({
    broker: br._id, title, cat, tt, rent, adv, fee, bed, bath, rooms: bed + (cat.includes("flat") ? 1 : 0), fur, gas, el: 0, water: 0,
    am: am.split(" "), area, address: area, city: "Karachi", lat, lng, perm, desc, extra: "",
  });
  await Property.create([
    p(a, "2-Bed Sunlit Family Apartment", "family_flat", "family", 55000, 110000, 27500, 2, 2, 1, 0, "parking wifi bath", "Clifton Block 5", 24.8138, 67.03, 0, "Upper portion with balcony, parking and 24/7 security."),
    p(a, "Executive 3-Bed Family Flat", "family_flat", "family", 95000, 190000, 47500, 3, 3, 0, 0, "parking ac wifi bath", "DHA Phase 6", 24.804, 67.071, 1, "Fitted kitchen, lift access and generator backup."),
    p(b, "Furnished 2-Room Bachelor Flat", "bachelor_flat", "bachelors", 38000, 38000, 19000, 2, 1, 0, 1, "parking wifi bath", "Gulistan-e-Johar", 24.918, 67.129, 0, "For IT professionals and students, close to University Road."),
    p(b, "Scholars Square Boys Hostel", "boys_hostel", "boys", 14000, 10000, 3000, 1, 1, 0, 0, "ac food wifi laundry bath", "Gulshan-e-Iqbal", 24.9215, 67.092, 0, "3-time mess, Wi-Fi and weekly laundry."),
    p(c, "Pearl Haven Girls Hostel", "girls_hostel", "girls", 18000, 15000, 4000, 1, 1, 0, 0, "food wifi laundry bath", "PECHS", 24.868, 67.051, 1, "Secure female residence with CCTV."),
    p(b, "Private En-Suite Room in North Nazimabad", "individual_room", "both", 20000, 20000, 6000, 1, 1, 0, 0, "wifi bath", "North Nazimabad", 24.94, 67.04, 0, "Private room with its own bathroom."),
    p(a, "Twin-Sharing Room near Bahadurabad", "shared_room", "both", 11000, 11000, 3000, 1, 1, 1, 0, "wifi", "Bahadurabad", 24.878, 67.066, 0, "Budget twin-sharing room."),
  ]);
};
