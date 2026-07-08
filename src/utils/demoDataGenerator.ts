import { Complaint } from "@/src/types/complaint";
import { subDays, subHours, subMinutes, format } from "date-fns";

const LOCATIONS = [
  { lat: 28.6139, lng: 77.2090, address: "Connaught Place, New Delhi" },
  { lat: 28.5355, lng: 77.2410, address: "Lajpat Nagar, New Delhi" },
  { lat: 28.7041, lng: 77.1025, address: "Rohini, New Delhi" },
  { lat: 28.5921, lng: 77.3173, address: "Mayur Vihar, New Delhi" },
  { lat: 28.5245, lng: 77.1855, address: "Vasant Kunj, New Delhi" },
  { lat: 28.6448, lng: 77.2167, address: "Karol Bagh, New Delhi" },
  { lat: 28.6276, lng: 77.2784, address: "Preet Vihar, New Delhi" },
];

const SCENARIOS = [
  { category: "Waste Burning", priority: "Critical", title: "Open garbage burning near residential area", department: "SWM", aiScore: 0.95 },
  { category: "Industrial Emission", priority: "Critical", title: "Thick black smoke from factory chimney", department: "DPCC", aiScore: 0.92 },
  { category: "Dust Pollution", priority: "High", title: "Uncovered construction materials on road", department: "PWD", aiScore: 0.88 },
  { category: "Vehicle Emission", priority: "Medium", title: "Commercial vehicle emitting heavy smoke", department: "Traffic Police", aiScore: 0.85 },
  { category: "Waste Dumping", priority: "High", title: "Illegal dumping of electronic waste", department: "SWM", aiScore: 0.89 },
  { category: "Dust Pollution", priority: "Medium", title: "Road sweeping causing extreme dust", department: "MCD", aiScore: 0.75 },
  { category: "Waste Burning", priority: "High", title: "Dry leaves being burnt in the park", department: "MCD", aiScore: 0.91 },
  { category: "Other", priority: "Low", title: "Bad odor from open drain", department: "Jal Board", aiScore: 0.65 },
];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateDemoComplaints(count: number): Omit<Complaint, "id">[] {
  const complaints: Omit<Complaint, "id">[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const scenario = SCENARIOS[getRandomInt(0, SCENARIOS.length - 1)];
    const loc = LOCATIONS[getRandomInt(0, LOCATIONS.length - 1)];
    
    // Distribute creation times over the last 7 days
    const daysAgo = getRandomInt(0, 6);
    const hoursAgo = getRandomInt(0, 23);
    const minutesAgo = getRandomInt(0, 59);
    
    const createdAtDate = subMinutes(subHours(subDays(now, daysAgo), hoursAgo), minutesAgo);
    const createdAt = createdAtDate.toISOString();
    
    // Determine status and timeline based on age
    let status: Complaint["status"] = "Reported";
    let updatedAt = createdAt;
    
    const timeline = [
      {
        status: "Reported",
        timestamp: createdAt,
        notes: "Complaint submitted by citizen"
      }
    ];

    if (daysAgo >= 1) {
      // Very likely to be resolved or dispatched
      const stateRand = Math.random();
      if (stateRand > 0.3) {
        status = "Resolved";
        const resolvedAt = subHours(createdAtDate, -getRandomInt(5, 24));
        updatedAt = resolvedAt.toISOString();
        timeline.push({ status: "Dispatched", timestamp: subHours(createdAtDate, -1).toISOString(), notes: "Assigned to field team" });
        timeline.push({ status: "Resolved", timestamp: updatedAt, notes: "Issue verified and cleared" });
      } else if (stateRand > 0.1) {
        status = "Investigating";
        updatedAt = subHours(createdAtDate, -getRandomInt(1, 10)).toISOString();
        timeline.push({ status: "Dispatched", timestamp: updatedAt, notes: "Field team is on site" });
      }
    } else {
      // Recent complaints
      if (Math.random() > 0.6) {
        status = "Investigating";
        updatedAt = subMinutes(createdAtDate, -getRandomInt(30, 120)).toISOString();
        timeline.push({ status: "Dispatched", timestamp: updatedAt, notes: "Field team deployed" });
      }
    }

    complaints.push({
      createdBy: `demo-user-${getRandomInt(1, 20)}`,
      title: scenario.title,
      description: "Demo description generated for the hackathon presentation. Demonstrating realistic scenario data.",
      category: scenario.category,
      location: {
        latitude: loc.lat + (Math.random() - 0.5) * 0.01,
        longitude: loc.lng + (Math.random() - 0.5) * 0.01,
        address: loc.address
      },
      imageUrl: "https://cleanair-ai.com/placeholder.png", // Replace with realistic placeholder if needed
      status,
      priority: scenario.priority as any,
      assignedDepartment: scenario.department,
      createdAt,
      updatedAt,
      timeline,
      upvotes: getRandomInt(0, 50),
      verified: Math.random() > 0.3
    });
  }

  return complaints;
}
