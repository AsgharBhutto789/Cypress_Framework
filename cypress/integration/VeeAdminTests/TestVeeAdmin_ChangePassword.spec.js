import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_ChangePassword} from "../../Pages/VeeAdminPages/Page_VeeAdminChangePassword"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const changePasswordpage = new VeeAdmin_ChangePassword
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class

/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application Change Password Test', function(){

    //part of before hook
    beforeEach(function(){
    
        // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(data){
        
         this.data=data
        }) 
        })
    
    beforeEach(function(){
    
          cy.fixture('VeeAdmin_ChangePassword').then(function(changePass_data){
            
            this.changePass_data=changePass_data
             
         })
        })
        
    // It blog defines that this is the test case

    it('Veeadmin Change Password' , function(){
        loginpage.navigate(this.data.url);
        console.log('Navigated to VeeAdmin URL')
    
        loginpage.enterEmailPass(this.changePass_data.email, this.changePass_data.pass);
        console.log('Enter Email, Password to Login VeeAdmin')
    
        loginpage.clickonLoginBtn();
        console.log('Clicked on Login Button')
    
        loginpage.clickonHumbergerbtn();
    
        action.ShouldHave(loginpage.getname, "automation, a")
        console.log('User must be logged in with the Specified User, User name must be displayed')
    
        changePasswordpage.changePassword(this.changePass_data.pass,this.changePass_data.newpass)
        console.log('Navigate to profile change password tab and updating the password')

        menupage.navigateToTab("Logout")
        console.log('Clicked on Logout Icon')
        action.VerifyUrlChange("#/login")
        action.wait()

        //Logged In with updated password to verify password change
        loginpage.enterEmailPass(this.changePass_data.email, this.changePass_data.newpass);
        console.log('Enter Email, Password to Login Veeadmin')

        loginpage.clickonLoginBtn();
        console.log('Clicked on Login Button')

        action.ShouldHave(loginpage.getname, "automation, a")
        console.log('User must be logged in with the Specified User with new password, User name must be displayed')

        // Reverting the passworrd back to original for further test case execution
        changePasswordpage.revertPassword(this.changePass_data.newpass, this.changePass_data.pass)
        console.log('Clicked on Edit Profile icon/ button')

        menupage.navigateToTab("Logout")
        console.log('Clicked on Logout Icon')
        action.VerifyUrlChange("#/login")
        action.wait()
    
        //Again Login to verify the password must be reverted and user successfully logged In
        loginpage.enterEmailPass(this.changePass_data.email, this.changePass_data.pass);

        console.log('Enter Email, Password to Login Veeadmin')

        loginpage.clickonLoginBtn();
        console.log('Clicked on Login Button')

        action.ShouldHave(loginpage.getname, "automation, a")
        console.log('User must be logged in with the Specified User with old password, User name must be displayed')

    })
})