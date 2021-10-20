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
var UniqueNumber= `${Math.floor(Math.random() * 1000)}`


var RoleName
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

        newRolepage.role_tab();
        action.wait();
 

        newRolepage.addRole();
        console.log('Clicked on Add role Button')
        RoleName = this.AddRoll_data.roleName + UniqueNumber
        
        const rolenum = newRolepage.roleList + RoleName + newRolepage.roleList1
        
        newRolepage.insertRole(RoleName)
        console.log('insert Role Nubmer')
        
        action.wait();   
        action.Contains_byXpath(rolenum, RoleName)


})
it('Add Permission' , function(){
        newRolepage.newAddedRole(RoleName);
        console.log('Clicked on last added role')

        newRolepage.addPermission();
        console.log('Clicked on add permission Button')

        newRolepage.permission();
        console.log('Check on permision checkbox')

        newRolepage.addNewPermission()
        console.log('Clicked on add new Button')
        action.wait()
        const pName= newRolepage.permissionName        
        action.ShouldVisibleInTable_ByXpath(pName,"View Specialist Schedule")

    })
    it('Delete Role' , function(){
        newRolepage.newAddedRole(RoleName);
        console.log('Click on new added role')        
        newRolepage.deletePermission();
        console.log('Clicked on delete Button')   
        action.wait()
        const Gridempty= newRolepage.GridEmpty
        
        action.ShouldVisibleInTable_ByXpath(Gridempty,"No permission added ")
    })
})  