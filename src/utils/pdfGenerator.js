// PDF Generation Utility
// This creates a downloadable PDF summary of the onboarding data

export const generateOnboardingPDF = (onboardingData) => {
    const { companyProfile, hiringRequirement, clientId } = onboardingData;

    // Create PDF content as HTML
    const pdfContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Onboarding Summary - ${companyProfile?.legalName || 'Client'}</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
      border-bottom: 3px solid #3b82f6;
      padding-bottom: 20px;
    }
    .header h1 {
      color: #3b82f6;
      margin: 0;
    }
    .header p {
      color: #666;
      margin: 10px 0 0 0;
    }
    .section {
      margin-bottom: 30px;
      page-break-inside: avoid;
    }
    .section-title {
      background: linear-gradient(135deg, #3b82f6, #a855f7);
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
      margin-bottom: 15px;
      font-size: 18px;
      font-weight: bold;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin-bottom: 15px;
    }
    .info-item {
      padding: 10px;
      background: #f8f9fa;
      border-left: 3px solid #3b82f6;
      border-radius: 3px;
    }
    .info-label {
      font-size: 12px;
      color: #666;
      margin-bottom: 5px;
      text-transform: uppercase;
      font-weight: 600;
    }
    .info-value {
      font-size: 14px;
      color: #333;
      font-weight: 500;
    }
    .client-id-box {
      background: linear-gradient(135deg, #eff6ff, #f3e8ff);
      border: 2px solid #3b82f6;
      border-radius: 10px;
      padding: 20px;
      text-align: center;
      margin: 30px 0;
    }
    .client-id-label {
      font-size: 14px;
      color: #666;
      margin-bottom: 10px;
    }
    .client-id-value {
      font-size: 32px;
      font-weight: bold;
      color: #3b82f6;
      font-family: 'Courier New', monospace;
      letter-spacing: 2px;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
      text-align: center;
      color: #666;
      font-size: 12px;
    }
    @media print {
      body {
        padding: 20px;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Client Onboarding Summary</h1>
    <p>Generated on ${new Date().toLocaleString()}</p>
  </div>

  ${clientId ? `
  <div class="client-id-box">
    <div class="client-id-label">Your Client ID</div>
    <div class="client-id-value">${clientId}</div>
  </div>
  ` : ''}

  <div class="section">
    <div class="section-title">Company Information</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Legal Name</div>
        <div class="info-value">${companyProfile?.legalName || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Trade Name</div>
        <div class="info-value">${companyProfile?.tradeName || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Industry</div>
        <div class="info-value">${companyProfile?.industry || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Company Size</div>
        <div class="info-value">${companyProfile?.companySize || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">GST Number</div>
        <div class="info-value">${companyProfile?.gstNumber || 'N/A'}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Registered Address</div>
    <div class="info-item">
      <div class="info-value">
        ${companyProfile?.street || ''}<br>
        ${companyProfile?.city || ''}, ${companyProfile?.state || ''} - ${companyProfile?.pinCode || ''}<br>
        India
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Primary Contact (SPOC)</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Name</div>
        <div class="info-value">${companyProfile?.spocName || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Designation</div>
        <div class="info-value">${companyProfile?.spocDesignation || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Email</div>
        <div class="info-value">${companyProfile?.spocEmail || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Phone</div>
        <div class="info-value">${companyProfile?.spocPhone || 'N/A'}</div>
      </div>
    </div>
  </div>

  ${hiringRequirement ? `
  <div class="section">
    <div class="section-title">Hiring Requirement</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Service Type</div>
        <div class="info-value">${hiringRequirement.serviceType || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Job Title</div>
        <div class="info-value">${hiringRequirement.jobTitle || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Department</div>
        <div class="info-value">${hiringRequirement.department || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Location</div>
        <div class="info-value">${hiringRequirement.location || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Number of Positions</div>
        <div class="info-value">${hiringRequirement.numberOfPositions || 'N/A'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Expected Joining Date</div>
        <div class="info-value">${hiringRequirement.expectedJoiningDate || 'N/A'}</div>
      </div>
    </div>
  </div>
  ` : ''}

  <div class="footer">
    <p><strong>Staffing Solutions Platform</strong></p>
    <p>This is an automatically generated document. For any queries, please contact your account manager.</p>
    <p>© ${new Date().getFullYear()} Staffing Solutions. All rights reserved.</p>
  </div>
</body>
</html>
  `;

    // Create a blob and download
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Onboarding_Summary_${clientId || Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
