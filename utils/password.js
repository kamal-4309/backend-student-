function generatePassword() {
  return Math.random().toString(36).slice(-8); // 8-char random password
}

module.exports = generatePassword;
