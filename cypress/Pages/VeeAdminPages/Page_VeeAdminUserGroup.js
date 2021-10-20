import { afterEach } from "mocha"
import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_UserGroup{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    addNewGroup_btn = ' //span[contains(text(), " Add Group ")]'
    groupName_Feilds = 'input[data-placeholder= "Group Name"]'
    save_btn ='//span[contains(text(),"Save")]'   
    groupList =  '//li[text()=" '
    groupList1=  ' "]'
    supportGroup_checkbox = '//input[@id="mat-checkbox-1-input"]'
    addMember_btn = '//span[contains(text(),"Add Members")]'
    searchMemberfilter = '//span[contains(text(),"Filter")]'
    saveMember= '//span[contains(text(),"Save")]'
    add_Btn = '//span[text() = "Add"]'
   
}