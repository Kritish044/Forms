import styles from "./ContactHeader.module.css";
const ContactHeader = () => {
  return (
    <div className={`${styles.contact_section}`}>
      <h1>CONTACT PAGE</h1>
      <p>
        If you have any inquiries, feedback, or simply wish to get in touch, feel free to contact us. Use the contact form on this page or reach us through our phone number, email address, or social media channels. We look forward to hearing from you and supporting you in any way we can.{" "}
      </p>
    </div>
  );
};

export default ContactHeader;