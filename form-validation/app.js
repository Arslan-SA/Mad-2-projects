
const { createApp } = Vue;

createApp({

  data() {
    return {
      name: "",
      email: "",
      phone: "",
      age: null,
      password: "",
      confirmPassword: "",
      submitted: false,
      helpMessage: ""
    };
  },

  computed: {

    // Name validation
    nameError() {
      if (!this.name) {
        return "Name is required.";
      }

      if (this.name.length < 3) {
        return "Name must contain at least 3 characters.";
      }

      return "";
    },

    // Email validation using regex
    emailError() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!this.email) {
        return "Email is required.";
      }

      if (!emailPattern.test(this.email)) {
        return "Enter a valid email address.";
      }

      return "";
    },

    // Phone validation using regex
    phoneError() {
      const phonePattern = /^[6-9]\d{9}$/;

      if (!this.phone) {
        return "Phone number is required.";
      }

      if (!phonePattern.test(this.phone)) {
        return "Enter a valid 10-digit Indian phone number.";
      }

      return "";
    },

    // Age validation
    ageError() {
      if (!this.age) {
        return "Age is required.";
      }

      if (this.age < 16 || this.age > 100) {
        return "Age must be between 16 and 100.";
      }

      return "";
    },

    // Password validation
    passwordError() {
      if (!this.password) {
        return "Password is required.";
      }

      if (this.password.length < 8) {
        return "Password must contain at least 8 characters.";
      }

      return "";
    },

    // Cross-field validation
    passwordMatchError() {
      if (!this.confirmPassword) {
        return "Please confirm your password.";
      }

      if (this.password !== this.confirmPassword) {
        return "Passwords do not match.";
      }

      return "";
    },

    // Aggregate form validation
    isFormValid() {
      return (
        this.nameError === "" &&
        this.emailError === "" &&
        this.phoneError === "" &&
        this.ageError === "" &&
        this.passwordError === "" &&
        this.passwordMatchError === ""
      );
    }

  },

  methods: {

    // Form submission
    handleSubmit() {
      this.submitted = false;

      if (this.isFormValid) {
        this.submitted = true;

        console.log("Registration successful!");
        console.log("Name:", this.name);
        console.log("Email:", this.email);
        console.log("Phone:", this.phone);
        console.log("Age:", this.age);
      }
    },

    // Help button
    showHelp() {
      this.helpMessage =
        "Fill in all fields correctly before registering.";
    },

    // Reset form
    resetForm() {
      this.name = "";
      this.email = "";
      this.phone = "";
      this.age = null;
      this.password = "";
      this.confirmPassword = "";
      this.submitted = false;
      this.helpMessage = "";
    }

  }

}).mount("#app");
