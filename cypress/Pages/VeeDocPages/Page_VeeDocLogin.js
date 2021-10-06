import {Action_Class} from "../../Actions/Page_Actions" 

const action = new Action_Class

export class VeeDoc_LoginPage{

// Following are the Locators for Login Pages
    loginpage_username = ':nth-child(1) > .vm-input'
    loginpage__password = ':nth-child(2) > .vm-input'

    loginpage_btn = '.text-center > .btn-vm-auth'

    logoutpage_btn = '.icon_vm_logout'

    getname ='.name'
 //
 
 //Function for Navigating to Veedoc Url
    navigate(url){

    cy.visit(url)

    }

  //Function for Enter Email Password
    enterEmailPass(email, password){

    action.SetText(this.loginpage_username, email)
    action.SetText(this.loginpage__password, password)

    }

 //Function for Clicking to Login Button
    clickonLoginBtn(){
      
   action.ClickElement(this.loginpage_btn)
  


    }
   //Function for Clicking to Logout Button
    clickonLogoutBtn(){

    
   action.ClickElement(this.logoutpage_btn)
     
         }
}