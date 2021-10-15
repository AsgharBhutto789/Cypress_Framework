import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_RolePage} from "../../Pages/VeeAdminPages/Page_VeeAdminRole"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const newRolepage = new VeeAdmin_RolePage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
//const RoleName 
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application CRUD Add Role Test', function(){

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
        const RoleName = this.AddRoll_data.roleName
    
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

        newRolepage.clickOnrole_tab();
        action.wait();
    
   
 
        // newRolepage.clickaddRole();
        // console.log('Clicked on Add role Button')
      
        
        // newRolepage.AddRole(this.AddRoll_data.roleName)
        // console.log('insert Role Nubmer')
        // action.wait();

        const roll= newRolepage.rollList + RoleName + newRolepage.rolllist1 
        action.ExpectEqual_byXpath(roll, this.AddRoll_data.roleName)

        // newRolepage.clickOnSave();
        // console.log('Clicked on save Button')
        // action.wait();         
})
it('Add Permission' , function(){
   
    
        newRolepage.clickNewAddedRole(this.AddRoll_data.roleName);
        console.log('Clicked on last added role')

       newRolepage.clickOnAddPermission();
       console.log('Clicked on add permission Button')
       

        newRolepage.checkOnPermission();
        console.log('Check on permision checkbox')
       

        newRolepage.clickOnAddNew()
        console.log('Clicked on add new Button')
        action.wait()
        const pName= newRolepage.permissionName
        
        action.ShouldVisibleInTable_ByXpath(pName,"View Specialist Schedule")

    })
    it('delete Role' , function(){
        newRolepage.clickNewAddedRole(this.AddRoll_data.roleName);
        console.log('Click on new added role')        
        newRolepage.clickOndelete();
        console.log('Clicked on delete Button')   
        action.wait()
        const Gridempty= newRolepage.GridEmpty
        
        action.ShouldVisibleInTable_ByXpath(Gridempty,"No permission added ")
    })
})  