import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_UserGroup} from "../../Pages/VeeAdminPages/Page_VeeAdminUserGroup"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const newusergrouppage = new VeeAdmin_UserGroup
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
var UniqueNumber= `${Math.floor(Math.random() * 1000)}`


var groupName
var groupnum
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
    
          cy.fixture('VeeAdmin_UserGroup').then(function(Addgroup_data){
            
            this.Addgroup_data=Addgroup_data
             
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
             
        newusergrouppage.UserGroup_tab();
        console.log('Clicked on user management')
 
    })

    it('Add New group' , function(){
   
        newusergrouppage.addGroup();
        console.log('Clicked on Add group Button')

        groupName = this.Addgroup_data.groupName + UniqueNumber        
        groupnum = newusergrouppage.groupList + groupName + newusergrouppage.groupList1

        newusergrouppage.insertGroup(groupName);
        console.log('Insert group name')   
        
        newusergrouppage.supportCheck();
        console.log('check on Support group checkbox')           
    
        action.wait();   
       action.Contains_byXpath(groupnum, groupName)
    
    })

    it('Add New Mamber' , function(){
        
        newusergrouppage.newAddedgroup(groupName)
        console.log('Clicked on lastest added role')

        newusergrouppage.addMember()
        console.log('Clicked on Add Member')
      
        newusergrouppage.searchMember(this.Addgroup_data.memberId)
        newusergrouppage.searchMember('{enter}')
        console.log('Insert Member name')   
        
        newusergrouppage.selectMember()
        console.log('select member via search filter and check on check box')   

        // newusergrouppage.searchMember('{enter}')
        // console.log('Insert Member name')  

        newusergrouppage.newAddedgroup(groupName)
        console.log('Clicked on lastest added role')

        action.ShouldVisibleInTable_ByXpath(newusergrouppage.AssertWith,"qaguy786@gmail.com")

   
    
    })

})


