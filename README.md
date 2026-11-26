# 🌐 Animated Portfolio Website


## 🛠️ Tech Stack

- ⚛️ React.js
- 🎨 Tailwind CSS
- 💾 Vercel(for deployment)

## 📁 Features

- Responsive design for all screen sizes 📱💻
- Smooth scroll and animation effects ✨
- Clean and modular React components 🧩
- Easy to customize with Tailwind utility classes 🎯
- Professional sections: About, Skills, Projects, Contact, etc. 👨‍💻


## 🧑‍💻 How to Use


### 1. Install Dependencies

```bash
npm install
```

### 2. Configure the contact form

The contact form uses EmailJS so SMTP credentials stay out of the browser bundle.
Copy `.env.example` to `.env.local` and add your EmailJS service ID, template ID,
and public key. Configure the EmailJS service to use the SMTP account for
`shivamchamoli03@gmail.com` (for Gmail, use an app password, not your account
password). Set the template recipient to `shivamchamoli03@gmail.com`, its reply-to
to `{{user_email}}`, and use the form fields `user_name`, `user_email`, `subject`,
and `message`. Add the same `VITE_EMAILJS_*` variables to your deployment's
environment settings and rebuild the site.

Never commit `.env.local` or an SMTP password.

### 3. Run the App

```bash
npm run dev
```


### 4. Build for Production

```bash
npm run build
```




## 🌟 Credits

This project was created with ❤️ by [Shivam Chamoli].
If you like it, feel free to ⭐ this repository and share!
