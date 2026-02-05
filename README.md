# Cypress Auto Test

โปรเจกต์นี้ใช้สำหรับทดสอบระบบ Authentication และฟีเจอร์อื่น ๆ ด้วย Cypress

## โครงสร้างโปรเจกต์

```
cypress.config.js
package.json
cypress/
  e2e/
    1.cy.js
  fixtures/
    example.json
  support/
    commands.js
    e2e.js
```

## วิธีติดตั้งและใช้งาน

1. ติดตั้ง dependencies

```bash
npm install
```

2. รัน Cypress

```bash
npx cypress open
```
หรือ
```bash
npx cypress run
```

## รายละเอียดการทดสอบ
- ทดสอบการเข้าสู่ระบบด้วยข้อมูลที่ถูกต้อง
- ตรวจสอบการนำทางไปยังหน้าหลักหลัง login
- มีการตั้งค่าให้การกรอกข้อมูลและคลิกช้าลง เพื่อจำลองการใช้งานจริง

## ข้อมูลเพิ่มเติม
- สามารถแก้ไขไฟล์ [cypress/e2e/1.cy.js](cypress/e2e/1.cy.js) เพื่อเพิ่ม test case ได้
- การตั้งค่า delay อยู่ใน [cypress/support/commands.js](cypress/support/commands.js)

## License
MIT
