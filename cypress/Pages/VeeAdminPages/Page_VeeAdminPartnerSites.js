//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_PartnerSitesPage{

    // Following are the Locators for Partnersite Tab Page
    addPartnersite_btn = '//span[contains(text(),"Add Partner S")]'

    editPartnersite_btn = '*//tr[1]/td[6]/button'

    removePartnersite_btn = '*//tr[1]/td[7]/button'

    getPartnersiteName = '//table/tbody/tr[1]/td[1]'

    checkIspresence = 'table[class="table soc-table"]'

   // getCity = '//table/tbody/tr[1]/td[4]'

    dialog_Deleteoption = '//span[contains(text(),"Delete")]'

    verifyPartnersiteName = '//td[contains(text(),"AAAA")]'

    getDescriptionColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(2)'

    getStateColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(3)'

    getCityColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(4)'

    getEditColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(6)'

    getRemoveColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(7)'

    getNameColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(3)'

    
//

// Function for Click to Add New partnersite
    clickonAddPartnersiteBtn(){

    action.wait()
    action.ClickElementBy_Xpath(this.addPartnersite_btn)

    }

    // clickonEditPartnersiteBtn(){

    //     action.ClickElementBy_Xpath(this.editPartnersite_btn)
    //     //action.locateby_xpath(this.logoutpage_btn)
    
    // }



// Verification function to Verify the partnersite State
    verifyPartnersiteState(description, state)  
    {

        cy.get(this.getDescriptionColumn).each(($e, index, $list) =>{

            const text=$e.text()
            if(text.includes(description))
            {

                cy.get(this.getStateColumn).eq(index).then(function(getstate){

        const statename= getstate.text()
        expect(statename).to.equal(state)  

})
    }
})
}

//Function for Verify the partnersite City
verifyPartnersiteCity(description, city)  
{

    cy.get(this.getDescriptionColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(description))
        {

            cy.get(this.getCityColumn).eq(index).then(function(getCity){

    const cityname= getCity.text()
    expect(cityname).to.equal(city)  

    })
        }
    })
        

}
//Function for Click to remove the partnersite
clickonRemovePartnersiteBtn(description)  
{

    cy.get(this.getDescriptionColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(description))
        {

            cy.get(this.getRemoveColumn).eq(index).then(function(removepartnersite){

   action.ClickElement(removepartnersite)
   
   // expect(cityname).to.equal(city)  

    })

        }
    })
}

//Function for Click to Edit the partnersite
clickonEditPartnersiteBtn(description)  
{

    cy.get(this.getDescriptionColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(description))
        {

            cy.get(this.getEditColumn).eq(index).then(function(editpartnersite){

   action.ClickElement(editpartnersite)
   // expect(cityname).to.equal(city)  

    })
        }
    })
        

}
}