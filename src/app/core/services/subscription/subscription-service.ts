import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable, Subscription } from 'rxjs';
import { BaseResponse } from '../../models/wrappers/base-response';
import { SearchResponse } from '../../models/wrappers/search-response';
import { SubscriptionPlan } from '../../models/subscription/subscription';
import { SubscriptionPlanWithFeature } from '../../models/subscription/subscription-with-feature';

@Service()
export class SubscriptionService {
  #http = inject(HttpClient);
  apiUrl: string = environment.apiUrl + "subscription/";

  getSubscriptionPlans(params: any): Observable<BaseResponse<SearchResponse<SubscriptionPlan>>> {
    return this.#http.get<BaseResponse<SearchResponse<SubscriptionPlan>>>(this.apiUrl + "search", { params: params });
  }

  getSubscriptionPlanById(id: string): Observable<BaseResponse<SubscriptionPlan>> {
    return this.#http.get<BaseResponse<SubscriptionPlan>>(this.apiUrl + "getbyid/" + id);
  }

  getSubscriptionPlanByIdWithFeature(id: string): Observable<BaseResponse<SubscriptionPlanWithFeature>> {
    return this.#http.get<BaseResponse<SubscriptionPlanWithFeature>>(this.apiUrl + "getbyidwithfeatures/" + id);
  }

  createSubscription(subscriptionPlan: SubscriptionPlan): Observable<BaseResponse<SubscriptionPlan>> {
    return this.#http.post<BaseResponse<SubscriptionPlan>>(this.apiUrl, subscriptionPlan)
  }

  updateFeatures(id: string, subscriptionPlan: SubscriptionPlanWithFeature): Observable<BaseResponse<SubscriptionPlanWithFeature>> {
    return this.#http.put<BaseResponse<SubscriptionPlanWithFeature>>(this.apiUrl + "updatefeatures/" + id, subscriptionPlan);
  }
}
