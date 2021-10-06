import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import { VeeAdmin_SpecialistsPage} from "../../Pages/VeeAdminPages/Page_VeeAdminSpecialists"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
import {Action_Class} from "../../Actions/Page_Actions"


const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const specialistspage= new VeeAdmin_SpecialistsPage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Specialists Searching and Pagination', function(){

//part of before hook
    beforeEach(function(){

// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeAdmin_LoginData').then(function(data){

    this.data=data
}) 
})
beforeEach(function(){

    cy.fixture('VeeAdmin_Specialities').then(function(specialists_data){
    
    this.specialists_data=specialists_data
     
 })
})
// It blog defines that this is the test case
it('Search Cardionlogy Specialist' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("speciality");
    console.log('Navigated on Specialities Tab')

    loginpage.clickonHumbergerbtn();

    specialistspage.searchSpecialist(this.specialists_data.partnersite, this.specialists_data.facility, this.specialists_data.speciality,
    this.specialists_data.searchname);
    console.log('Search the Cardiology Specialist')

     action.ShouldVisibleInTable_ByXpath(specialistspage.checkIspresence, 'td', this.specialists_data.searchname)
     console.log('Verify the Searched Specialist must be filtered and displayed and Search name must be matches with the created one.')

     action.ShouldVisibleInTable_ByXpath(specialistspage.checkIspresence, 'td', this.specialists_data.speciality)
     console.log('Verify the Searched Specialist must be filtered and displayed and Search specailist type must be matches with the created one.')
  
   
    // action.wait()

    
    })
// It blog defines that this is the test case
 it('Pagination, Item Per Page Option and Its Verification' , function(){

    
       specialistspage.selectAllPartnersite();
       console.log('Selecting the All Partnersite option')

        specialistspage.clickNextpage()
        console.log('Clicking on Next Pagination button')

       action.Contains(specialistspage.paginator, " 6 – 10 ")
       console.log('Paginator Label text contains Expexted label text on the bases of Item per page selection')

        action.ShouldEnabled(specialistspage.nextPage)
        console.log('Next Page Button must be enabled and ready for more click operations')

        action.wait()

        specialistspage.clickPreviouspage()
        console.log('Clicking on Previous Pagination button')

        action.Contains(specialistspage.paginator, " 1 – 5 ")
        console.log('Paginator Label text contains Expexted label text on the bases of Item per page selection')

        action.ShouldDisabled(specialistspage.previousPage)
        console.log('Previous Page Button must be disabled')

        action.wait()

        specialistspage.itemPerpage();
        console.log('Selecting the 25 Item Per page option')
        
        action.ShouldVerifyCount_ByXpath(specialistspage.checkIspresence, 'mat-expansion-panel', 25)
        console.log('Verify the item per page Specialist rows count must be matches with the selected Item Option "25" ')     




        // recurse(
        //    ()=> cy.get('button[aria-label="Next page"]'),
        //     ($next)=> $next.hasClass('disabled'),{

        //         post(){

        //             cy.get('button[aria-label="Next page"]').click()

        //             cy.wait(5000)
        //         }
        //     }
        // ) 

// cy.get('button[aria-label="Next page"]')
// .invoke('attr', 'disabled')
// .then(disabled =>{
//     disabled ? cy.log('buttonIsDiabled') : cy.get('button[aria-label="Next page"]').click()
// })

})



})