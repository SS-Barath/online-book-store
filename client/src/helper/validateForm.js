export const validateRegister = (formData) => {
    const errors = {};

    if (!formData.name.trim()) {
        errors.name = "Name is required";
    } else if (!/^[A-Za-z0-9\s]+$/.test(formData.name)) {
        errors.name = "Name can contain only letters";
    }

    if (!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Enter a valid email";
    }

    if (!formData.password) {
        errors.password = "Password is required";
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/.test(formData.password)) {
        errors.password = "Password must be 8 - 15 characters, include uppercase, lowercase, numbers & special character.";
    }

    if (!formData.confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
    }

    return errors;
};

export const validateSignin = (formData) => {
    const errors = {};

    if (!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Enter a valid email";
    }

    if (!formData.password) {
        errors.password = "Password is required";
    }

    return errors;
};

export const validateAddress = (formData) => {
    const errors = {};

    if(!formData.address.trim()){
        errors.address = "Address is required";
    }

    if(!formData.city.trim()){
        errors.city = "City is required";
    }

    if(!formData.pincode.trim()){
        errors.pincode = "Pincode is required";
    }else if(!/^[0-9]{6}$/.test(formData.pincode)){
        errors.pincode = "Enter valid 6 digit pincode";
    };

    if(!formData.phone.trim()){
        errors.phone = "Phone Number is required";
    }else if(!/^[0-9]{10}$/.test(formData.phone)){
        errors.phone = "Enter a valid 10 digit phone number";
    }

    return errors;
};

export const validateCurrentPassword = (currentPassword) => {
    if(!currentPassword) return "Please enter your current password.";
    return null;
};

export const validateNewPassword = (newPassword, confirmPassword) => {
    const errors = {};

    if(!newPassword){
        errors.newPassword = "New Password is required";
    }else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@!%*?&]{8,15}$/.test(newPassword)){
        errors.newPassword = "Password must be 8-15 characters, include uppercase, lowercase, numbers & special character.";
    }

    if(!confirmPassword) {
        errors.confirmPassword = "Please confirm your new password";
    }else if(newPassword !== confirmPassword){
        errors.confirmPassword = "Passwords does not match";
    }

    return errors;
};

export const validateBook = (formData, editId) => {
    const errors = {};

    if(!formData.title.trim()){
        errors.title  ="Title is required";
    }

    if(!formData.author.trim()){
        errors.author = "Author is required";
    }

    if(!formData.description.trim()){
        errors.description = "Description is required"
    }

    if(!formData.price) {
        errors.price = "Price is required";
    }else if(formData.price <= 0){
        errors.price = "Price must be greater that 0";
    }

    if(!formData.categoryId){
        errors.categoryId = "Please select a category";
    }

    if(!formData.stock) {
        errors.stock = "Stock is required";
    }else if (formData.stock < 0){
        errors.stock = "Stock cannot be negative";
    }

    if(!editId && !formData.image){
        errors.image = "Book image is required";
    }

    if(formData.image){
        const fileTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
        const maxFileSize = 2 * 1024 * 1024;

        if(!fileTypes.includes(formData.image.type)){
            errors.image = "Only JPG, JPEG, PNG files are allowed";
        }

        if(formData.image.size > maxFileSize){
            errors.image = "Image size must be less than 2MB";
        }
    }
    return errors;
};
