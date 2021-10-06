//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_DashboardPage{

    // Following are the Locators for Dashboard Page
    createNewsession_btn = '.btn-vm-icon > span'

    endpoint_tab = '#mat-tab-label-1-1'

    pendingRequest_tab = '#mat-tab-label-1-2'

    Humberger_btn = '#mat-select-value-5'

    logoutpage_btn = '//span[@class="ng-tns-c117-9 ng-star-inserted"]'

    getMRNColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(6)'

    getStateColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(11)'
//

   
//Function for Click to New Session Button
    newSession(){

    action.ClickElement(this.createNewsession_btn)
    //action.locateby_xpath(this.logoutpage_btn)

    }

    //Function for Verify End Point
    verifyEndpointName(MRN, endpoint)  
    {

        cy.get(this.getMRNColumn).each(($e, index, $list) =>{

            const text=$e.text()
            if(text.includes(MRN))
            {

                cy.get(this.getStateColumn).eq(index).then(function(getendpoint){

        const endpointname= getendpoint.text()
        expect(endpointname).to.equal(endpoint)  

})
    }
})

}

}