import {VeeDoc_MenusPage} from "../../Pages/VeeDocPages/Page_VeeDocMenus"  
import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"  
import {VeeDoc_ProfilePage} from "../../Pages/VeeDocPages/Page_VeeDocProfileupdate"  
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage = new VeeDoc_LoginPage()  
const menu = new VeeDoc_MenusPage()
const profilepage = new VeeDoc_ProfilePage()
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeDoc Profile Details Update', function(){

beforeEach(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').as('login')
   
 
})
beforeEach(function(){
    
    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
    
  })
 })
beforeEach(function(){

    cy.fixture('VeeDoc_ProfileUpdate').then(function(profile_data){
    
    this.profile_data=profile_data
     
 })
})
// It blog defines that this is the test case
it('VeeDoc Profile Update' , function(){

    const login = this.login.Login[2]

    loginpage.navigate(this.url.veedoc_url);
    console.log('Navigated to VeeDoc URL')

    loginpage.enterEmailPass(login.email, login.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    profilepage.editProfile()
    console.log('Clicked on Edit Profile icon/ button')

    profilepage.updateProfilechanges(this.profile_data.fname, this.profile_data.lname, this.profile_data.zipcode,
    this.profile_data.practicegroup)
    console.log('Updating the Profile Details, Fisrt Name, Last Name, Zipcode and Practice Group')

    profilepage.goBack()
    console.log('Clicked on Go back button')

    action.Contains_byXpath(profilepage.verify_namechanges, this.profile_data.lname)
    console.log('Verify that the Profile Fisrt and Last Name must be changed and matches with the updated data')

    action.Contains_byXpath(profilepage.verify_groupchange, this.profile_data.practicegroup)
    console.log('Verify that the Profile Practice Group Info must be changed and matches with the updated data')

    action.Contains_byXpath(profilepage.verify_zipchange, this.profile_data.zipcode)
    console.log('Verify that the Zipcode must be changed and matches with the updated data')


    //Below is the code of reverting profile details to original form

    profilepage.editProfile()
    console.log('Clicked on Edit Profile icon/ button')

    profilepage.revertProfile(this.profile_data.originalfname, this.profile_data.oginallname, this.profile_data.originalzip,
    this.profile_data.originalpgroup)
    console.log('Reverting back Profile to original Details, Fisrt Name, Last Name, Zipcode and Practice Group')
    
    profilepage.goBack()
    console.log('Clicked on Go back button')
   
    action.Contains_byXpath(profilepage.verify_namechanges, this.profile_data.originalfname)
    console.log('Verify that the Profile Fisrt and Last Name must be back to Original form')

    action.Contains_byXpath(profilepage.verify_groupchange, this.profile_data.originalpgroup)
    console.log('Verify that the Profile Practice Group Info must be must be back to Original form')
    
    action.Contains_byXpath(profilepage.verify_zipchange, this.profile_data.originalzip)
    console.log('Verify that the Zipcode must be must be back to Original form')


    //Navigate to Logout tab and its verification
    menu.navigateToTab("Logout")
    action.VerifyUrlChange("#/login")
   
    
    
    
    })

})