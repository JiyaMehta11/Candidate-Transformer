<h1 align="center">🚀 Candidate Data Transformation Pipeline</h1>

<p align="center">
A modular data transformation pipeline that ingests candidate information from multiple heterogeneous sources, normalizes and merges the data into a canonical schema, and generates configurable output formats.
</p>

<hr>

<h2>📌 Overview</h2>

<p>
Recruitment systems often receive candidate information from multiple sources such as ATS exports, recruiter spreadsheets, resumes, and recruiter notes. These sources frequently contain inconsistent, duplicate, or incomplete information.
</p>

<p>This project implements a <strong>Candidate Data Transformation Pipeline</strong> that:</p>

<ul>
  <li>Ingests candidate data from multiple structured and unstructured sources.</li>
  <li>Normalizes inconsistent information.</li>
  <li>Merges and deduplicates candidate profiles.</li>
  <li>Assigns confidence scores to merged data.</li>
  <li>Produces configurable output schemas.</li>
  <li>Validates final outputs using JSON Schema.</li>
</ul>

<hr>

<h2>✨ Features</h2>

<h3>✅ Multi-Source Ingestion</h3>

<table>
  <tr>
    <th>Source</th>
    <th>Type</th>
  </tr>
  <tr>
    <td>ATS Export</td>
    <td>JSON</td>
  </tr>
  <tr>
    <td>Recruiter Spreadsheet</td>
    <td>CSV</td>
  </tr>
  <tr>
    <td>Resume</td>
    <td>PDF</td>
  </tr>
  <tr>
    <td>Recruiter Notes</td>
    <td>TXT</td>
  </tr>
</table>

<br>

<h3>✅ Data Normalization</h3>

<p>The pipeline standardizes:</p>

<ul>
  <li>Emails → lowercase + validation</li>
  <li>Phone numbers → E.164 format</li>
  <li>Skills → canonical names</li>
  <li>Dates → ISO format</li>
  <li>Duplicate values → removed</li>
</ul>

<h4>Examples</h4>

<pre>
JIYA0704.BE23@CHITKARA.EDU.IN
↓
jiya0704.be23@chitkara.edu.in
</pre>

<pre>
95181xxxxx
↓
+9195181xxxxx
</pre>

<pre>
js, javascript
↓
JavaScript
</pre>

<h3>✅ Profile Merging</h3>

<p>Data from multiple sources is merged into a single canonical profile.</p>

<p><strong>Merge strategies:</strong></p>

<ul>
  <li>Emails → Union</li>
  <li>Phones → Union</li>
  <li>Skills → Union</li>
  <li>Experience → Merge</li>
  <li>Conflicting fields → Highest confidence source wins</li>
</ul>

<h3>✅ Confidence Scoring</h3>

<table>
  <tr>
    <th>Source</th>
    <th>Confidence</th>
  </tr>
  <tr>
    <td>LinkedIn</td>
    <td>0.95</td>
  </tr>
  <tr>
    <td>Resume</td>
    <td>0.90</td>
  </tr>
  <tr>
    <td>GitHub</td>
    <td>0.85</td>
  </tr>
  <tr>
    <td>ATS</td>
    <td>0.80</td>
  </tr>
  <tr>
    <td>Recruiter CSV</td>
    <td>0.75</td>
  </tr>
  <tr>
    <td>Recruiter Notes</td>
    <td>0.60</td>
  </tr>
</table>

<p>
Overall profile confidence is computed using contributing source confidences.
</p>

<h3>✅ Config-Driven Projection Layer</h3>

<p>
The output schema can be customized through configuration files without modifying source code.
</p>

<pre>
{
  "fields": [
    {
      "path": "full_name"
    },
    {
      "path": "primary_email",
      "from": "emails[0]"
    },
    {
      "path": "top_skills",
      "from": "skills"
    }
  ],
  "include_confidence": true,
  "on_missing": "null"
}
</pre>

<h3>✅ Schema Validation</h3>

<p>Final canonical profiles are validated using:</p>

<ul>
  <li>AJV</li>
  <li>JSON Schema</li>
</ul>

<hr>

<h2>🏗️ Architecture</h2>

<pre>
Input Sources
      │
      ▼
+----------------+
|    Parsers     |
+----------------+
      │
      ▼
+----------------+
| Normalization  |
+----------------+
      │
      ▼
+----------------+
| Merge Engine   |
+----------------+
      │
      ▼
+----------------+
| Projection     |
| Layer          |
+----------------+
      │
      ▼
+----------------+
| Validation     |
+----------------+
      │
      ▼
   Output JSON
</pre>

<hr>

<h2>📂 Project Structure</h2>

<pre>
candidate-transformer/
│
├── src/
│   ├── app.js
│   ├── cli.js
│   │
│   ├── controllers/
│   ├── routes/
│   ├── parsers/
│   ├── normalizers/
│   ├── merger/
│   ├── projection/
│   ├── validator/
│   ├── confidence/
│   ├── provenance/
│   └── utils/
│
├── sample-inputs/
├── config/
├── output/
├── tests/
│
├── package.json
├── README.md
└── Candidate_Transformer_Design_Document.pdf
</pre>

<hr>

<h2>🛠️ Technologies Used</h2>

<ul>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>Multer</li>
  <li>csv-parser</li>
  <li>pdf-parse</li>
  <li>AJV</li>
  <li>Lodash</li>
  <li>UUID</li>
  <li>libphonenumber-js</li>
  <li>Jest</li>
</ul>

<hr>

<h2>⚙️ Installation</h2>

<pre>
git clone https://github.com/JiyaMehta11/Candidate-Transformer.git
</pre>

<p>Move into the project directory and install dependencies:</p>

<pre>
npm install
</pre>

<hr>

<h2>▶️ Running the Project</h2>

<h3>Start the Server</h3>

<pre>
npm run dev
</pre>

<p>or</p>

<pre>
npm start
</pre>

<p>Server starts at:</p>

<pre>
http://localhost:5000
</pre>

<hr>

<h2>🖥️ API Usage</h2>

<h3>Endpoint</h3>

<pre>
POST /api/transform
</pre>

<h3>URL</h3>

<pre>
http://localhost:5000/api/transform
</pre>

<h3>Request Body</h3>

<p>Use <strong>multipart/form-data</strong></p>

<table>
  <tr>
    <th>Key</th>
    <th>Type</th>
    <th>Required</th>
  </tr>
  <tr>
    <td>files</td>
    <td>File</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td>config</td>
    <td>Text</td>
    <td>No</td>
  </tr>
</table>

<h3>Sample Request</h3>

<pre>
sample-inputs/ats.json
sample-inputs/recruiter.csv
sample-inputs/notes.txt
sample-inputs/resume.pdf
</pre>

<p>
Optionally provide a custom configuration JSON.
</p>

<hr>

<h2>📤 Sample Output (Default)</h2>

<pre>
{
  "candidate_id": "29baa4d2-b926-4ad0-a822-dfdb6782455e",
  "full_name": "Jiya Mehta",
  "emails": [
    "jiya0704.be23@chitkara.edu.in"
  ],
  "phones": [
    "+919518115112"
  ],
  "skills": [
    "React",
    "Node.js",
    "JavaScript"
  ],
  "overall_confidence": 0.8
}
</pre>

<h2>📤 Sample Output (Custom Projection)</h2>

<pre>
{
  "full_name": "Jiya Mehta",
  "primary_email": "jiya0704.be23@chitkara.edu.in",
  "top_skills": [
    "React",
    "Node.js",
    "JavaScript"
  ],
  "overall_confidence": 0.8
}
</pre>

<hr>

<h2>📄 Sample Inputs & Outputs</h2>

<pre>
sample-inputs/
├── ats.json
├── recruiter.csv
├── notes.txt
└── resume.pdf

output/
├── default-output.json
└── custom-output.json

config/
└── customConfig.json
</pre>

<hr>

<h2>⚠️ Assumptions</h2>

<ul>
  <li>Resume extraction uses regex-based parsing.</li>
  <li>Canonical skill mapping is dictionary-based.</li>
  <li>Invalid emails and phone numbers are discarded.</li>
  <li>Missing values are returned as null.</li>
</ul>

<hr>

<h2>🚧 Limitations</h2>

<ul>
  <li>OCR for scanned PDFs is not implemented.</li>
  <li>Advanced NLP extraction is not implemented.</li>
  <li>Fuzzy candidate matching is not implemented.</li>
  <li>LinkedIn/GitHub API integration is not implemented.</li>
</ul>

<hr>

<h2>🔮 Future Enhancements</h2>

<ul>
  <li>OCR support for scanned resumes.</li>
  <li>NLP-based resume parsing.</li>
  <li>Advanced entity resolution.</li>
  <li>Real-time API integrations.</li>
  <li>Frontend dashboard for visualization and uploads.</li>
</ul>

<hr>

<h2>👨‍💻 Author</h2>

<p>
<strong>Jiya Mehta</strong><br><br>
</p>

<hr>
