/**
 * contactform controller
 */

import { factories } from '@strapi/strapi';
import emailService from '../services/email'; 
export default factories.createCoreController('api::contactform.contactform', ({ strapi }) => ({
  async create(ctx) {
    try {
      const response = await super.create(ctx);
        console.log('✅ Contact form entry created:', response)    ;
     
        const { fullName,jobTitle, workEmail , phoneNumber , companyName, companySize , countryORRegion,reasonForContact,provideMoreDetails } = ctx.request.body.data;
        
        await emailService.sendEmail({
        to: process.env.EMAIL_TO,
        subject: `New Contact Form Submission from ${fullName}`,
        text: `From: ${fullName} (${workEmail})`,
        html: `<p>From: <strong>${fullName}</strong>
        <p><strong>Email: </strong>${workEmail}</p>
        <p><strong>Job Title:</strong> ${jobTitle}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Company Name:</strong> ${companyName}</p>
        <p><strong>Company Size:</strong> ${companySize}</p>
        <p><strong>Country/Region:</strong> ${countryORRegion}</p>
        <p><strong>Reason for Contact:</strong> ${reasonForContact}</p>
        <p><strong>Message:</strong> ${provideMoreDetails}</p>

        
        `,
      });

    return  ctx.send({ message: 'Email sent successfully'});

    } catch (error) {
  console.error('Error in contactform create:', error.message);
  console.error(error.stack);
  ctx.throw(500, 'Unable to submit form: ' + error.message);
    }

  },
}));
