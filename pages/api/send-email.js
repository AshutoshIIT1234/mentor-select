import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { type, mentorData } = req.body;

    // Create transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'nextuteedtech@gmail.com',
        pass: process.env.EMAIL_PASSWORD // App password from Gmail
      }
    });

    if (type === 'mentor') {
      // Email to mentor
      const mentorEmail = {
        from: 'Nextute <nextuteedtech@gmail.com>',
        to: mentorData.email,
        subject: 'Registration Successful - Nextute Mentor Program',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #0F172A; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #4A7BA7, #9DD15C); padding: 30px; text-align: center; border-radius: 10px; }
              .header h1 { color: white; margin: 0; font-size: 28px; }
              .content { background: #F8FAFC; padding: 30px; border-radius: 10px; margin-top: 20px; }
              .info-box { background: white; padding: 15px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #5DADA9; }
              .chapter-list { background: #E0F7F6; padding: 15px; border-radius: 8px; margin-top: 15px; }
              .chapter-item { padding: 8px; margin: 5px 0; background: white; border-radius: 5px; display: flex; align-items: center; }
              .checkmark { color: #5DADA9; margin-right: 10px; font-weight: bold; }
              .footer { text-align: center; margin-top: 30px; color: #64748B; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎉 Welcome to Nextute!</h1>
              </div>
              
              <div class="content">
                <h2>Dear ${mentorData.name},</h2>
                <p>Thank you for registering as a mentor with Nextute! We're excited to have you on board.</p>
                
                <h3>Your Registration Details:</h3>
                
                <div class="info-box">
                  <strong>Name:</strong> ${mentorData.name}
                </div>
                
                <div class="info-box">
                  <strong>College:</strong> ${mentorData.college}
                </div>
                
                <div class="info-box">
                  <strong>Email:</strong> ${mentorData.email}
                </div>
                
                <div class="info-box">
                  <strong>Contact:</strong> ${mentorData.contact}
                </div>
                
                <div class="info-box">
                  <strong>Exam:</strong> ${mentorData.exam}
                </div>
                
                <div class="info-box">
                  <strong>Subject:</strong> ${mentorData.subject}
                </div>
                
                <div class="chapter-list">
                  <strong>Assigned Chapters:</strong>
                  ${mentorData.selectedChapters.map(chapter => `
                    <div class="chapter-item">
                      <span class="checkmark">✓</span>
                      ${chapter}
                    </div>
                  `).join('')}
                </div>
                
                <p style="margin-top: 20px;">We will contact you soon with further details about your mentoring schedule and responsibilities.</p>
                
                <p>If you have any questions, feel free to reach out to us at <a href="mailto:nextuteedtech@gmail.com">nextuteedtech@gmail.com</a></p>
              </div>
              
              <div class="footer">
                <p>Best regards,<br><strong>Team Nextute</strong></p>
                <p style="font-size: 12px; color: #94A3B8;">This is an automated email. Please do not reply directly to this message.</p>
              </div>
            </div>
          </body>
          </html>
        `
      };

      await transporter.sendMail(mentorEmail);
    }

    if (type === 'admin') {
      // Email to admin
      const adminEmail = {
        from: 'Nextute System <nextuteedtech@gmail.com>',
        to: 'nextuteedtech@gmail.com',
        subject: `New Mentor Registration - ${mentorData.name}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #0F172A; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #4A7BA7, #9DD15C); padding: 30px; text-align: center; border-radius: 10px; }
              .header h1 { color: white; margin: 0; font-size: 24px; }
              .content { background: #F8FAFC; padding: 30px; border-radius: 10px; margin-top: 20px; }
              .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              .info-table td { padding: 12px; border-bottom: 1px solid #E2E8F0; }
              .info-table td:first-child { font-weight: bold; color: #5DADA9; width: 150px; }
              .chapter-list { background: #E0F7F6; padding: 15px; border-radius: 8px; margin-top: 15px; }
              .chapter-item { padding: 8px; margin: 5px 0; background: white; border-radius: 5px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📋 New Mentor Registration</h1>
              </div>
              
              <div class="content">
                <p><strong>A new mentor has registered on the Nextute platform.</strong></p>
                
                <table class="info-table">
                  <tr>
                    <td>Mentor Name</td>
                    <td>${mentorData.name}</td>
                  </tr>
                  <tr>
                    <td>College</td>
                    <td>${mentorData.college}</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>${mentorData.email}</td>
                  </tr>
                  <tr>
                    <td>Contact</td>
                    <td>${mentorData.contact}</td>
                  </tr>
                  <tr>
                    <td>Exam</td>
                    <td>${mentorData.exam}</td>
                  </tr>
                  <tr>
                    <td>Subject</td>
                    <td>${mentorData.subject}</td>
                  </tr>
                  <tr>
                    <td>Registration Date</td>
                    <td>${new Date().toLocaleString()}</td>
                  </tr>
                </table>
                
                <div class="chapter-list">
                  <strong>Assigned Chapters (${mentorData.selectedChapters.length}):</strong>
                  ${mentorData.selectedChapters.map((chapter, idx) => `
                    <div class="chapter-item">
                      ${idx + 1}. ${chapter}
                    </div>
                  `).join('')}
                </div>
                
                <p style="margin-top: 20px; padding: 15px; background: #FEF3C7; border-left: 4px solid #F59E0B; border-radius: 5px;">
                  <strong>Action Required:</strong> Please review and contact the mentor for next steps.
                </p>
              </div>
            </div>
          </body>
          </html>
        `
      };

      await transporter.sendMail(adminEmail);
    }

    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ message: 'Failed to send email', error: error.message });
  }
}
