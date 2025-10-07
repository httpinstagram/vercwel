Vercel Secure Email Sender (Node.js/Serverless)
This project provides a secure way to send HTML emails to multiple recipients using a Vercel Serverless Function (api/send-email.js) and Nodemailer, ensuring that sensitive SMTP credentials are never exposed on the client side.

🚀 How to Deploy
Clone or Create the Project: Use the files provided to create the project structure.

Upload to GitHub: Commit these files and push them to a new GitHub repository.

Deploy on Vercel: Connect your Vercel account to the new GitHub repository.

🔒 Critical Step: Environment Variables
Before your deployment will work, you MUST configure the following four environment variables in your Vercel Project Settings (Settings -> Environment Variables):

Key

Example Value

Description

SMTP_HOST

smtp.sendgrid.net or smtp.gmail.com

The address of your mail server.

SMTP_PORT

587 or 465

The port for your mail server (e.g., 587 for TLS, 465 for SSL).

SMTP_USER

apikey or your-email@gmail.com

Your SMTP username or API Key.

SMTP_PASS

SG.xxxxxxxxxx or app-specific-password

Your SMTP password or API secret.

The serverless function (api/send-email.js) relies entirely on these variables to authenticate and send the messages.