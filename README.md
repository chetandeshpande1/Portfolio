# Chetan Deshpande Portfolio

A personal portfolio that showcases Chetan Deshpande's experience, skills, and projects. Visitors can download his resume and send a message through the contact form. The site uses HTML, CSS, JavaScript, and Bootstrap and can be served directly by GitHub Pages.

## Run locally

From the project root, where `index.html` is located, start a static server with Python 3.

```sh
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) in your browser. The site requires no build step. Internet access is needed to load CDN assets and use the contact form.

## Configure EmailJS

1. Connect your email provider in **Email Services** and copy its Service ID. [EmailJS service setup](https://www.emailjs.com/docs/tutorial/adding-email-service/)
2. Create two templates in **Email Templates** and copy their IDs. For the owner notification, set **To Email** to the portfolio owner's address and **Reply-To** to `{{email}}`. For the visitor confirmation, set **To Email** to `{{email}}`. [EmailJS template setup](https://www.emailjs.com/docs/tutorial/creating-email-template/)
3. Copy the Public Key from **Account**. [EmailJS Public Key instructions](https://www.emailjs.com/docs/tutorial/creating-contact-form/#getting-your-public-key)
4. Set the existing constants in [js/main.js](js/main.js) to the values from your EmailJS account.

| Constant | Value |
| --- | --- |
| `SERVICE_ID` | Connected email service ID |
| `NOTIFICATION_TEMPLATE_ID` | Owner notification template ID |
| `TEMPLATE_ID` | Visitor confirmation template ID |
| `PUBLIC_KEY` | EmailJS account Public Key |

The form supplies `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}`, and `{{time}}` to both templates. It sends the owner notification first, then the visitor confirmation.

## GitHub Pages

Publish the directory containing `index.html` and the site assets. The resume link uses a relative URL so it resolves under a repository subpath. Preserve the capitalization of `assets/New Resume/Chetan_Deshpande_Resume.pdf` when publishing or replacing the PDF.
