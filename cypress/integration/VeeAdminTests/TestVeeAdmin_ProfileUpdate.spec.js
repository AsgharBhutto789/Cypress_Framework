import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_profileUpdate} from "../../Pages/VeeAdminPages/Page_VeeAdminProfileUpdate"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const ProfileUpdatepage = new VeeAdmin_profileUpdate
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class

/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application Change Password Test', function(){

    //part of before hook
    beforeEach(function(){
    
        // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(loginData){
            this.loginData=loginData
    
        }) 
        })
    

    beforeEach(function(){
    
          cy.fixture('VeeAdmin_ProfileUpdate').then(function(updateprofile_data){
            
            this.updateprofile_data=updateprofile_data
             
         })
        })
        
    // It blog defines that this is the test case

    it('Veeadmin Update Profile' , function(){
     
        
        loginpage.navigate(this.loginData.url);
        console.log('Navigated to VeeAdmin URL')
    
        loginpage.enterEmailPass(this.loginData.email2,this.loginData.pass2);
        console.log('Enter Email, Password to Login VeeAdmin')
    
        loginpage.clickonLoginBtn();
        console.log('Clicked on Login Button')
    
        loginpage.clickonHumbergerbtn();
    
        action.ShouldHave(loginpage.getname, "automation, a")
        console.log('User must be logged in with the Specified User, User name must be displayed')
       
        ProfileUpdatepage.EditProfileWork(this.updateprofile_data.newlName,this.updateprofile_data.newfName,this.updateprofile_data.newadd1,this.updateprofile_data.newadd2,this.updateprofile_data.newzCode,this.updateprofile_data.newcity1)


    })
})
