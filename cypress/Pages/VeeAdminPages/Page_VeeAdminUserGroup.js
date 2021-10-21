import { filter } from "cypress/types/bluebird"
import { afterEach } from "mocha"
import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_UserGroup
{
    //Function for clicking on user manangement tab
    userManagement_tab = 'div[aria-posinset="4"]'
    addNewGroup_btn = ' //span[contains(text(), " Add Group ")]'
    groupName_Feilds = 'input[data-placeholder= "Group Name"]'
    save_btn ='//span[contains(text(),"Save")]'   
    groupList =  '//li[text()=" '
    groupList1=  ' "]'
    supportGroup_checkbox = '//input[@id="mat-checkbox-1-input"]'
    addMember_btn = '//span[contains(text(),"Add Members")]'
    searchMemberfilter = '//span[contains(text(),"Filter")]'
    selectMember = ''
    saveMember= '//span[contains(text(),"Save")]'
    add_Btn = '//span[text() = "Add"]'
   

//Function for clicking on user manangement tab
UserGroup_tab()
{  
    action.ClickElement(this.userManagement_tab)
    action.wait()
}

//Function for clicking on add group button
addGroup()
{
    action.ClickElementBy_Xpath(this.addNewGroup_btn)
    action.wait()
}

//Function for Insert Group
insertGroup(groupnum)
{
   
    action.SetText(this.groupName_Feilds, groupnum)
    action.wait()
   // action.ClickElementBy_Xpath(this.save_btn)

}


//Function for check on Support group
supportCheck()
{
   
    action.ForceEnableElementBy_Xpath(this.supportGroup_checkbox)
    action.wait()
}

 //Function for clicking on added added
 newAddedgroup(groupName1)
  {
    action.wait()
    const group = this.groupList + groupName1 + this.groupList1
    action.ClickElementBy_Xpath(group)
   }
   
//Function for clicking on on add member button
addMember()
{
   action.ClickElementBy_Xpath(this.addMember_btn)
   action.wait()
}

//Function for searching member
searchMember()
{
    action.SetText(this.searchMemberfilter)
    action.wait()
}

//Function for searching member
selectMember()
{
    action.wait()
    action.ClickElementBy_Xpath(this.selectMember)
}

Addselectedmember()
{
    action.wait()
    action.ClickElementBy_Xpath(this.selectMember)
}

add()
{
    action.wait()
    action.ClickElementBy_Xpath(this.addMember_btn)
}
}