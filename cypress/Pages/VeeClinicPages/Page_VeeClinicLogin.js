import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_LoginPage{

    loginpage_username = ':nth-child(1) > .vm-input'
    loginpage__password = ':nth-child(2) > .vm-input'

    loginpage_btn = '.text-center > .btn-vm-auth'

    Humberger_btn = '.navbar-toggler'

    logoutpage_btn = '.icon_vm_logout'

    getname ='.name'

    navigate(url){

    cy.visit(url)

    }

    enterEmailPass(email, password){

    action.SetText(this.loginpage_username, email)
    action.SetText(this.loginpage__password, password)
   

    }

    clickonLoginBtn(){

   action.ClickElement(this.loginpage_btn)

    }

    clickonLogoutBtn(){

    action.wait()    
    //action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}