export default function handler(req, res)
{
  const profiles = {
    "101": {
      id: 101,
      owner: "user-a",
      name:  "lab user A",
      email: "user-a@example.test"
    },
    "102": {
      id: 102,
      owner: "user-b",
      name: "lab user B",
      email: "user-b@example.test"
    }
  }:

  const id = String(req.query.id || "");
  const profile = profiles[id];

  if (!profile) {
    return res.status(404).json({ error:
      "Profile not found" });
  }

  return res.status(200).json(profile);
}
