import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Hardcoded admin principal - always has admin access
  let HARDCODED_ADMIN = Principal.fromText("4pffu-hxlch-qlsii-bwvva-ngnd7-jfqc7-xp7bj-6wcvg-6rv5b-smsm6-5qe");
  accessControlState.userRoles.add(HARDCODED_ADMIN, #admin);
  accessControlState.adminAssigned := true;

  public type Submission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    plan : Text;
    screenshot : Storage.ExternalBlob;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  let submissions = Map.empty<Nat, Submission>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextId = 0;

  public shared func submitMembership(name : Text, email : Text, phone : Text, plan : Text, screenshotBlobId : Storage.ExternalBlob) : async Nat {
    let id = nextId;
    nextId += 1;

    let submission : Submission = {
      id;
      name;
      email;
      phone;
      plan;
      screenshot = screenshotBlobId;
      timestamp = Time.now();
    };

    submissions.add(id, submission);

    id;
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all submissions");
    };
    submissions.values().toArray();
  };

  public query ({ caller }) func getSubmissionsByPlan(plan : Text) : async [Submission] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view submissions by plan");
    };

    submissions.values().toArray().filter(
      func(s) { s.plan == plan }
    );
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
