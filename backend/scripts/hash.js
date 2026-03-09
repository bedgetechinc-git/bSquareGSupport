import bcrypt from "bcrypt";

const run = async () => {
    const hash = await bcrypt.hash("Admin@123", 12);
    console.log(hash);
};

run();
