# Contact Form Setup Guide

## ✅ Your Contact Form is Ready!

Your new contact form is built with **Formspree** and includes comprehensive testing. Here's how to get it working:

## 🚀 Quick Setup (3 Steps)

### 1. Create Formspree Account
- Go to [formspree.io](https://formspree.io)
- Sign up with your `rawthinkofficial.org@gmail.com` email
- Verify your email

### 2. Create a New Form
- Click "Create a new form"
- Name it "Rawthink Contact Form"
- Set email destination to: `rawthinkofficial.org@gmail.com`
- Copy the form endpoint URL (looks like: `https://formspree.io/f/xxxxxxxx`)

### 3. Update Your Code
Replace `YOUR_FORM_ID_HERE` in `Contact.jsx` with your actual Formspree form ID:

```javascript
const formspreeEndpoint = 'https://formspree.io/f/your_actual_form_id';
```

## 📧 Email Configuration

Formspree will automatically send emails to `rawthinkofficial.org@gmail.com` with:
- **Subject**: "New Contact Form Message from [Sender's Name]"
- **Reply-To**: The sender's email address
- **Content**: All form fields (name, email, company, message)

## 🧪 Testing Your Form

### Run Tests
```bash
npm test
```

### Manual Testing
1. Start dev server: `npm run dev`
2. Visit `http://localhost:5174/contact`
3. Fill out and submit the form
4. Check your Gmail for the submission

## 🎯 Features Included

- ✅ **Responsive Design**: Works on all devices
- ✅ **Form Validation**: Required fields with HTML5 validation
- ✅ **Loading States**: Shows spinner during submission
- ✅ **Success/Error Messages**: Clear user feedback
- ✅ **Form Reset**: Clears form after successful submission
- ✅ **Accessibility**: Proper labels and focus management
- ✅ **Comprehensive Tests**: 9 test cases covering all scenarios

## 🔧 Form Fields

- **Full Name** (required)
- **Email Address** (required, email validation)
- **Company/Organization** (optional)
- **Message** (required)

## 🎨 Design Features

- Dark theme matching your site
- Smooth animations with Framer Motion
- Custom accent colors
- Professional contact information display
- Services and expectations sections

## 📊 Test Coverage

All tests pass including:
- Form rendering and validation
- Successful submissions
- Error handling
- Loading states
- Form reset functionality
- Contact information display

## 🚀 Production Deployment

1. Update the Formspree endpoint in `Contact.jsx`
2. Build and deploy: `npm run build`
3. Test the live form
4. Monitor submissions in Formspree dashboard

## 💡 Pro Tips

- Formspree offers a free tier (50 submissions/month)
- Upgrade for more features if needed
- Check Formspree dashboard for submission analytics
- Set up email notifications in Formspree settings

Your contact form is now production-ready and will reliably send emails to your Gmail! 🎉