import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_PendingSpecialist} from "../../Pages/VeeAdminPages/Page_VeeAdminPendingSpecialist"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const newpendingspecialistpage = new VeeAdmin_PendingSpecialist
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class

/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application pending Specialist Test', function(){

    //part of before hook
    beforeEach(function(){
    
        // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(data){
        
         this.data=data
        }) 
        })
    
    beforeEach(function(){
    
          cy.fixture('VeeAdmin_PendingSpecialities').then(function(AddPendingSpecialist_data){
            
            this.AddPendingSpecialist_data=AddPendingSpecialist_data
             
         })
        })
        
    // It blog defines that this is the test case
    it('Go to login' , function(){
        
    
        loginpage.navigate(this.data.url);
        console.log('Navigated to VeeAdmin URL')
    
        loginpage.enterEmailPass(this.data.email, this.data.pass);
        console.log('Enter Email, Password to Login VeeAdmin')
    
        loginpage.clickonLoginBtn();
        console.log('Clicked on Login Button')
    
        loginpage.clickonHumbergerbtn();
    
        action.ShouldHave(loginpage.getname, "Khatri, R")
        console.log('User must be logged in with the Specified User, User name must be displayed')
    
        menupage.navigateToTab("user");
        console.log('Navigated on User Tab')
    
        loginpage.clickonHumbergerbtn();
             
        newpendingspecialistpage.goToPendingSpecialist();
        console.log('Clicked on user pending speacialist')
 
    })
    it('Search pending specialist' , function(){

        newpendingspecialistpage.searchName(this.AddPendingSpecialist_data.firstnameSearch)
        console.log('Insert pending speacialist name')

})
})