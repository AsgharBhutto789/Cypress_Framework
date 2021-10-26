import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_PendingSpecialist
{
    //Function for clicking on Pending Specialist tab
    pendingSpecialist_tab = 'div[aria-posinset="3"]'
    searchViaName = '//input[@id="mat-input-1"]'


    //Function for clicking on Pending Specialist tab
    goToPendingSpecialist()
    {
    action.ClickElement(this.pendingSpecialist_tab)
    action.wait()
    }
    //Function for inserting value in search filters
    searchName(firstnameSearch)
    {
    action.SetTextBy_Xpath(this.searchViaName,firstnameSearch)
    action.wait()
    }

}