describe('Test case Authentication', () => {
  it('ตรวจสอบการเข้าสู่ระบบด้วยข้อมูลถูกต้อง', () => {
    cy.visit('http://dekjummum.buu.in.th:8320/auth/login')
    cy.get('[name="username"]').type('nutz')
    cy.get('[name="password"]').type('123456')
    cy.get('.text-blue-900').click()
    // ตรวจสอบว่า URL เปลี่ยนไปหน้าหลักหลัง login
    cy.url().should('include', '/overview')
    // ตรวจสอบ element ที่ควรปรากฏบนหน้าหลัก เช่น ข้อความต้อนรับหรือเมนูหลัก
    cy.contains('ผลประเมิน').should('be.visible')
    cy.get('#sidebarOpenBtn').click()
    cy.get('.pb-6 > .flex').click()
    cy.url().should('include', '/auth/login')




  })
  it('ตรวจสอบการเข้าสู่ระบบด้วยข้อมูลผิดพลาด', () => {
    cy.visit('http://dekjummum.buu.in.th:8320/auth/login')
    cy.get('[name="username"]').type('wronguser')
    cy.get('[name="password"]').type('wrongpassword')
    cy.get('.text-blue-900').click()
    cy.url().should('include', '/auth/login')
    cy.contains('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง').should('be.visible')

  })
  it('ตรวจสอบการเข้าสู่ระบบโดยบัญชีที่ถูกปิดใช้งาน', () => {
    cy.visit('http://dekjummum.buu.in.th:8320/auth/login')
    cy.get('[name="username"]').type('testinactive')
    cy.get('[name="password"]').type('123456')
    cy.get('.text-blue-900').click()
    cy.url().should('include', '/auth/login')
    cy.contains('บัญชีของคุณถูกปิดใช้งานกรุณาติดต่อผู้ดูแลระบบ').should('be.visible')
  })
  // it('ตรวจสอบการเข้าสู่ระบบด้วย BUU Account', () => {
  //   cy.visit('http://dekjummum.buu.in.th:8320/auth/login')
  //   cy.get('[name="username"]').type('65160......') #ใส่รหัสนักศึกษา
  //   cy.get('[name="password"]').type('........') #ใส่รหัสผ่าน
  //   cy.get('.text-blue-900').click()
  //   // ตรวจสอบว่า URL เปลี่ยนไปหน้าหลักหลัง login
  //   cy.url().should('include', '/overview')
  //   // ตรวจสอบ element ที่ควรปรากฏบนหน้าหลัก เช่น ข้อความต้อนรับหรือเมนูหลัก
  //   cy.contains('ผลประเมิน').should('be.visible')
  // })

  it('ตรวจสอบการออกจากระบบ', () => {
    cy.visit('http://dekjummum.buu.in.th:8320/auth/login')
    cy.get('[name="username"]').type('nutz')
    cy.get('[name="password"]').type('123456')
    cy.get('.text-blue-900').click()
    // ตรวจสอบว่า URL เปลี่ยนไปหน้าหลักหลัง login
    cy.url().should('include', '/overview')
    // ตรวจสอบ element ที่ควรปรากฏบนหน้าหลัก เช่น ข้อความต้อนรับหรือเมนูหลัก
    cy.contains('ผลประเมิน').should('be.visible')
    cy.get('#sidebarOpenBtn').click()
    cy.get('.pb-6 > .flex').click()
    cy.url().should('include', '/auth/login')
  })

})