//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_UserPage{

    // Following are the Locators for User Page
    usermanagement_tab = 'div[aria-posinset="1"]'
    
    rolemanagement_tab = 'div[aria-posinset="2"]'

    pendingspecialist_tab = 'div[aria-posinset="3"]'

    usergroup_tab = 'div[aria-posinset="1"]'

    searchUser = 'input[data-placeholder="Search ... "]'

    addUser_btn = 'button[type="Submit"]'

    status_dropdown = 'mat-select[placeholder="Status"]'

    select_Allstatus_ = '//mat-option[1]/span'

    select_Activestatus_ = '//mat-option[2]/span'

    select_Inactivestatus_ = '//mat-option[3]/span'

    getEmailColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(3)'

    getEditColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(4)> button:nth-child(2)'

    checkIspresence = 'table[class="table soc-table"]'

    getNameColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(1)'

    getEmployeeColumn = 'table[class="table soc-table"]>tbody>tr td:nth-child(2)'

    //

    //Function for Navigating to Veedoc Url
    addUser(){

    action.ClickElement(this.addUser_btn)

    }

    //Function for Navigating to Veedoc Url
    searchAdduser(name){

        action.EnterAndSearch(this.searchUser, name)
    
        }

// Verification function to Verify the User Employer name using the provided email address
verifyUpdatedEmployee(email, name)  
{

    cy.get(this.getEmailColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(email))
        {

            cy.get(this.getEmployeeColumn).eq(index).then(function(getname){

    const username= getname.text()
    expect(username).to.contains(name)  

})
}
})
}

    
//Function for Click to Edit the User
clickonEditUserBtn(email)  
{

    cy.get(this.getEmailColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(email))
        {

            cy.get(this.getEditColumn).eq(index).then(function(editemail){

   action.ClickElement(editemail)
   // expect(cityname).to.equal(city)  

    })
        }
    })

}
// Verification function to Verify the User Name using the provided email address
verifyAddedUserName(email, name)  
{

    cy.get(this.getEmailColumn).each(($e, index, $list) =>{

        const text=$e.text()
        if(text.includes(email))
        {

            cy.get(this.getNameColumn).eq(index).then(function(getname){

    const username= getname.text()
    expect(username).to.contains(name)  

})
}
})
}





}