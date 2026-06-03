import { readdirSync, statSync } from "fs";
import { join } from "path";

export default function DownloadsPage() {
  const downloadsDir = join(process.cwd(), "public", "downloads");
  let files: { name: string; size: string }[] = [];

  try {
    const filenames = readdirSync(downloadsDir);
    files = filenames
      .filter((f) => f.endsWith(".zip"))
      .map((name) => {
        const stats = statSync(join(downloadsDir, name));
        const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
        return { name, size: `${sizeMB} MB` };
      });
  } catch {
    files = [];
  }

  const projectInfo: Record<string, { db: string; admin: string; access: string }> = {
    "Gau_Amrit_Traders_Project.zip": {
      db: "ep-falling-fog-aov74stk (ap-southeast-1)",
      admin: "owner / GauAmrit@2026",
      access: "?key=gauamrit2026",
    },
    "Royal_Water_Solutions_Project.zip": {
      db: "ep-summer-mouse-apzt6eg9 (us-east-1)",
      admin: "owner / Royal@2026",
      access: "?key=royal2026",
    },
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 20px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8, color: "#1a1a1a" }}>Project Downloads</h1>
      <p style={{ color: "#666", marginBottom: 30 }}>Click the Download button to save the file to your computer.</p>

      {files.map((file) => {
        const info = projectInfo[file.name];
        return (
          <div
            key={file.name}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: 12,
              padding: 24,
              marginBottom: 20,
              background: "#fafafa",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 18, margin: 0, color: "#333" }}>{file.name.replace(/_/g, " ").replace(".zip", "")}</h2>
                <p style={{ color: "#888", margin: "4px 0 0" }}>{file.size}</p>
              </div>
              <a
                href={`/downloads/${file.name}`}
                download
                style={{
                  display: "inline-block",
                  background: "#2563eb",
                  color: "#fff",
                  padding: "12px 28px",
                  borderRadius: 8,
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: 16,
                }}
              >
                Download
              </a>
            </div>
            {info && (
              <div style={{ marginTop: 16, padding: "12px 16px", background: "#f0f4ff", borderRadius: 8, fontSize: 14, color: "#444", lineHeight: 1.8 }}>
                <div><strong>Database:</strong> {info.db}</div>
                <div><strong>Admin Login:</strong> {info.admin}</div>
                <div><strong>Admin Access:</strong> {info.access}</div>
              </div>
            )}
          </div>
        );
      })}

      <div style={{ marginTop: 30, padding: 20, background: "#fffbeb", borderRadius: 12, border: "1px solid #fde68a" }}>
        <h3 style={{ margin: "0 0 8px", color: "#92400e" }}>After Download - Setup Steps:</h3>
        <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 2, color: "#555" }}>
          <li>Extract the ZIP file</li>
          <li>Open terminal in the extracted folder</li>
          <li>Run: <code style={{ background: "#f3f4f6", padding: "2px 6px", borderRadius: 4 }}>npm install</code></li>
          <li>Run: <code style={{ background: "#f3f4f6", padding: "2px 6px", borderRadius: 4 }}>npx prisma generate</code></li>
          <li>Run: <code style={{ background: "#f3f4f6", padding: "2px 6px", borderRadius: 4 }}>npm run dev</code></li>
          <li>Open: <code style={{ background: "#f3f4f6", padding: "2px 6px", borderRadius: 4 }}>http://localhost:3000</code></li>
        </ol>
      </div>
    </div>
  );
}
