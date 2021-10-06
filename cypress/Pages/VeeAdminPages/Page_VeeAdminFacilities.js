//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_FacilitiesPage{

    // Following are the Locators for Login Page
    selectPartnersite = 'mat-select-2'

    facilities_tab = 'mat-tab-label-1-0'

    facilities_tab = 'mat-tab-label-1-1'

    addFacility = 'button[type=submit]'

    Humberger_btn = '.navbar-toggler'

    logoutpage_btn = '.icon_vm_logout'

    getname ='#user-name-last-initial'

    dialog_Deleteoption = '//span[contains(text(),"Delete")]'

    getCityColumn = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(3)'

    getNameColumn = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(1)'

    checkIspresence = 'table[class="table soc-table ng-star-inserted"]'

    getEditColumn = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(6)'

    getRemoveColumn = 'table[class="table soc-table ng-star-inserted"]>tbody>tr td:nth-child(7)'

    verifyFacility = '//td[contains(text(),"AAAA")]'

    //

    //Function for Click to Add Facility
    clickonAddFacilityBtn(){

        action.wait()
        action.ClickElement(this.addFacility)
        //action.locateby_xpath(this.logoutpage_btn)
    
        }



// Verification function to Verify the partnersite State
        verifyFacilityName(city, fname)  
        {
    
            cy.get(this.getCityColumn).each(($e, index, $list) =>{
    
                const text=$e.text()
                if(text.includes(city))
                {
    
                    cy.get(this.getNameColumn).eq(index).then(function(getname){
    
            const facilityname= getname.text()
            expect(facilityname).to.equal(fname)  
    
    })
        }
    })

        }
//Function for Click to Edit the Facility
clickonEditFacilityBtn(cityname)  
{

    cy.get(this.getCityColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(cityname))
        {

            cy.get(this.getEditColumn).eq(index).then(function(editfacility){

   action.ClickElement(editfacility)

    })
        }
    })
}

//Function for Click to Edit the Facility
clickonRemoveFacilityBtn(cityname)  
{

    cy.get(this.getCityColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(cityname))
        {

            cy.get(this.getRemoveColumn).eq(index).then(function(removefacility){

   action.ClickElement(removefacility)

    })
        }
    })
}

//Function for Verify the partnersite City
verifyUpdatedFacilityName(cityname, fname)  
{

    cy.get(this.getCityColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(cityname))
        {

            cy.get(this.getNameColumn).eq(index).then(function(getupdatedName){

    const newname= getupdatedName.text()
    expect(newname).to.equal(fname)  

    })
        }
    })
}
    }