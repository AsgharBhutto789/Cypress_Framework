import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_RolePage} from "../../Pages/VeeAdminPages/Page_VeeAdminRole"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
import { VeeAdmin_AddRoomPage } from "../../Pages/VeeAdminPages/Page_VeeAdminAddRoom"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const newRolepage = new VeeAdmin_RolePage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class

/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application CRUD User Test', function(){

    //part of before hook
    beforeEach(function(){
    
        // Fixture is used for search the files with the specified name within the fixturesFolder 
            cy.fixture('VeeAdmin_LoginData').then(function(data){
        
            this.data=data
        }) 
        })
    
    beforeEach(function(){
    
            cy.fixture('VeeAdmin_AddRole').then(function(AddRoll_data){
            
            this.AddRoll_data=AddRoll_data
             
         })
        })
        
    // It blog defines that this is the test case
    it('Add New Role' , function(){
    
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


        newRolepage.ClickOnrole_tab();
       
        action.wait();

        // newRolepage.ClickaddRole_btn();
      
        
        // newRolepage.AddRole(this.AddRoll_data.roleName)
        // action.wait();

        // newRolepage.ClickOnSave_btn();
        // action.wait();

        newRolepage.ClickNewAddedRoll();
        action.wait();

        newRolepage.ClickOnAddPermission_btn();
        action.wait();

    })

})